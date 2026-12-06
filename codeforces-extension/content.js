const SERVER = "http://localhost:27121";

// Hide the tags. Once the problem is solved (the sidebar's "Last submissions" box lists an
// accepted submission), leave the rating tag, the one titled "Difficulty", readable.
const solved = document.querySelector("#sidebar .verdict-accepted") !== null;
document.querySelectorAll(".tag-box").forEach((tag) => {
  if (solved && tag.getAttribute("title") === "Difficulty") return;
  tag.textContent = "XXX";
});

// A handle's tooltip names its rank ("Expert so-and-so"); content.css hides the colour.
document.querySelectorAll(".rated-user[title]").forEach((a) => a.removeAttribute("title"));

function showPopup(message, isError = false) {
  document.getElementById("cph-popup")?.remove();
  const popup = document.createElement("div");
  popup.id = "cph-popup";
  popup.className = isError ? "cph-popup--error" : "cph-popup--success";
  popup.textContent = message;
  document.body.append(popup);
  setTimeout(() => {
    popup.classList.add("cph-popup--leaving");
    setTimeout(() => popup.remove(), 150);
  }, 2000);
}

function getProblemInfo() {
  const p = window.location.pathname;
  let m = p.match(/\/problemset\/problem\/(\d+)\/(\w+)/i);
  if (m) return { contestId: m[1], index: m[2].toUpperCase(), submitPath: "/problemset/submit" };
  // During a contest the problem is not in the problemset yet, so it has to be
  // submitted through the contest's own submit page.
  m = p.match(/\/(contest|gym)\/(\d+)\/problem\/(\w+)/i);
  if (m) return { contestId: m[2], index: m[3].toUpperCase(), submitPath: `/${m[1]}/${m[2]}/submit` };
  return null;
}

function getCleanHtml(original) {
  if (!original) return null;
  const clone = original.cloneNode(true);

  clone.querySelectorAll(".cph-buttons, .cph-btn").forEach((el) => el.remove());

  clone.querySelectorAll('script[type^="math/tex"]').forEach((script) => {
    const isDisplay = /mode=display/.test(script.getAttribute("type"));
    const tex = script.textContent;

    let prev = script.previousElementSibling;
    while (prev && (prev.classList.contains("MathJax") || prev.classList.contains("MathJax_Preview"))) {
      const toRemove = prev;
      prev = prev.previousElementSibling;
      toRemove.remove();
    }

    script.replaceWith(document.createTextNode(isDisplay ? `$$${tex}$$` : `$${tex}$`));
  });

  clone.querySelectorAll("pre code").forEach((code) => {
    code.textContent = code.textContent;
  });

  clone.querySelectorAll("*").forEach((el) => {
    for (const attr of Array.from(el.attributes)) el.removeAttribute(attr.name);
  });

  return clone.innerHTML;
}

function getProblemHtml() {
  return getCleanHtml(document.querySelector(".problem-statement"));
}

function getEditorialHtml() {
  return getCleanHtml(document.querySelector(".ttypography"));
}

function addCornerButton(container, label, onClick, [bg, fg] = ["#d97757", "#fff"]) {
  if (getComputedStyle(container).position === "static") {
    container.classList.add("cph-corner-host");
  }

  const btn = document.createElement("button");
  btn.textContent = label;
  btn.className = "cph-btn cph-btn--corner";
  btn.style.setProperty("--cph-bg", bg);
  btn.style.setProperty("--cph-fg", fg);
  btn.addEventListener("click", onClick);
  container.append(btn);
  return btn;
}

const LANG_OPTION_PATTERN = {
  js: /Node\.js/i,
  cpp: /G\+\+17/i,
  c: /GCC C11/i,
};

function selectLanguage(lang) {
  const pattern = LANG_OPTION_PATTERN[lang];
  const selects = document.querySelectorAll('select[name="programTypeId"]');
  const candidates = selects.length ? selects : document.querySelectorAll("select");

  for (const select of candidates) {
    const option = Array.from(select.options).find((o) => pattern.test(o.textContent));
    if (option) {
      select.value = option.value;
      select.dispatchEvent(new Event("input", { bubbles: true }));
      select.dispatchEvent(new Event("change", { bubbles: true }));
      return true;
    }
  }
  return false;
}

if (/^\/(problemset|(contest|gym)\/\d+)\/submit$/.test(window.location.pathname)) {
  const raw = localStorage.getItem("__ext_submit");
  if (raw) {
    localStorage.removeItem("__ext_submit");
    const { contestId, index, singleTest, lang } = JSON.parse(raw);
    (async () => {
      let code;
      try {
        const params = new URLSearchParams({ lang });
        if (singleTest) params.set("singleTest", "1");
        code = await fetch(`${SERVER}/code?${params}`).then((r) => r.text());
      } catch {
        showPopup("Server not running", true);
        return;
      }
      // The problemset page takes a code like "1234A"; a contest page has a dropdown of indexes.
      const codeInput = document.querySelector('[name="submittedProblemCode"]');
      const problemInput = codeInput || document.querySelector('[name="submittedProblemIndex"]');
      if (problemInput) {
        problemInput.value = codeInput ? contestId + index : index;
        problemInput.dispatchEvent(new Event("input", { bubbles: true }));
        problemInput.dispatchEvent(new Event("change", { bubbles: true }));
      }
      selectLanguage(lang);
      if (document.querySelector(".ace_editor")) {
        chrome.runtime.sendMessage({ type: "setAceCode", code });
        showPopup("Ready to submit");
      } else {
        showPopup("Editor not found", true);
      }
    })();
  }
} else if (/^\/blog\/entry\/\d+/.test(window.location.pathname)) {
  const post = document.querySelector(".ttypography");
  const container = document.querySelector("div#pageContent > div:last-child");
  if (post && container) {
    addCornerButton(container, "Send Editorial", async () => {
      const html = getEditorialHtml();
      if (!html) {
        showPopup("Could not find editorial content", true);
        return;
      }
      try {
        await fetch(`${SERVER}/editorial`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ html }),
        });
        showPopup("Sent editorial");
      } catch {
        showPopup("Server not running", true);
      }
    });
  }
} else {
  const div = document.querySelector(".sample-tests .section-title");

  if (div) {
    div.classList.add("cph-toolbar-host");

    const btnContainer = document.createElement("div");
    btnContainer.className = "cph-buttons";

    const inputs = Array.from(document.querySelectorAll(".sample-tests .input pre"));
    const input = inputs.shift();

    let singleTest = false;

    if (inputs.length) {
      const parse = (el) => el.innerHTML.replace(/<br\s*\/?>$/i, "").trim();

      const consolidateBtn = document.createElement("button");
      consolidateBtn.textContent = "Consolidate Tests";

      consolidateBtn.addEventListener("click", function () {
        singleTest = true;

        const inputs = Array.from(document.querySelectorAll(".sample-tests .input pre"));
        const input = inputs.shift();
        const inputContent = [inputs.length + 1, parse(input)];
        while (inputs.length) {
          inputContent.push(parse(inputs[0]));
          inputs[0].parentElement.remove();
          inputs.shift();
        }
        input.innerHTML = inputContent.join("<br>");

        const outputs = Array.from(document.querySelectorAll(".sample-tests .output pre"));
        const output = outputs.shift();
        const outputContent = [parse(output)];
        while (outputs.length) {
          outputContent.push(parse(outputs[0]));
          outputs[0].parentElement.remove();
          outputs.shift();
        }
        output.innerHTML = outputContent.join("<br>");

        this.disabled = true;
      });

      btnContainer.append(consolidateBtn);
    }

    const localBtn = document.createElement("button");
    localBtn.textContent = "Local";

    localBtn.addEventListener("click", async () => {
      const inputPre = document.querySelector(".sample-tests .input pre");
      const outputPre = document.querySelector(".sample-tests .output pre");
      try {
        await fetch(`${SERVER}/write`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            input: inputPre.innerText.trim(),
            output: outputPre.innerText.trim(),
          }),
        });
        showPopup("Loaded test case");
      } catch {
        showPopup("Server not running", true);
      }
    });

    const claudeBtn = document.createElement("button");
    claudeBtn.textContent = "Send to Claude";

    claudeBtn.addEventListener("click", async () => {
      const html = getProblemHtml();
      if (!html) {
        showPopup("Could not find problem statement", true);
        return;
      }
      try {
        await fetch(`${SERVER}/analyze`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ html }),
        });
        showPopup("Sent to Claude");
      } catch {
        showPopup("Server not running", true);
      }
    });

    const makeSubmitBtn = (label, lang) => {
      const btn = document.createElement("button");
      btn.textContent = label;
      btn.addEventListener("click", () => {
        const info = getProblemInfo();
        if (!info) {
          showPopup("Could not parse problem URL", true);
          return;
        }
        localStorage.setItem("__ext_submit", JSON.stringify({ ...info, singleTest, lang }));
        window.location.href = info.submitPath;
      });
      return btn;
    };

    const jsBtn = makeSubmitBtn("JavaScript", "js");
    const cppBtn = makeSubmitBtn("C++", "cpp");

    const cBtn = makeSubmitBtn("C", "c");

    btnContainer.append(localBtn, claudeBtn, jsBtn, cppBtn, cBtn);
    const colors = {
      "Consolidate Tests": ["#64748b", "#fff"],
      Local: ["#0f766e", "#fff"],
      "Send to Claude": ["#d97757", "#fff"],
      JavaScript: ["#f7df1e", "#1f2328"],
      "C++": ["#00599c", "#fff"],
      C: ["#5c6bc0", "#fff"],
    };
    for (const btn of btnContainer.children) {
      const [bg, fg] = colors[btn.textContent];
      btn.classList.add("cph-btn");
      btn.style.setProperty("--cph-bg", bg);
      btn.style.setProperty("--cph-fg", fg);
    }

    div.append(btnContainer);
  }
}

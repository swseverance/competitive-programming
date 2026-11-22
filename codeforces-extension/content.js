const SERVER = "http://localhost:27121";

const style = document.createElement("style");
style.textContent = `
  @keyframes __popup-in {
    from { opacity: 0; transform: translateX(-50%) translateY(8px); }
    to   { opacity: 1; transform: translateX(-50%) translateY(0); }
  }
  @keyframes __popup-out {
    to { opacity: 0; }
  }
  #__popup {
    position: fixed;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%);
    padding: 10px 20px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    color: white;
    z-index: 9999;
    pointer-events: none;
    animation: __popup-in 0.15s ease;
  }
  #__popup.success { background: #00aa00; }
  #__popup.error   { background: #ef4444; }
`;
document.head.append(style);

document.querySelectorAll(".tag-box").forEach((tag) => {
  tag.textContent = "XXX";
});

function showPopup(message, isError = false) {
  document.getElementById("__popup")?.remove();
  const popup = document.createElement("div");
  popup.id = "__popup";
  popup.className = isError ? "error" : "success";
  popup.textContent = message;
  document.body.append(popup);
  setTimeout(() => {
    popup.style.animation = "__popup-out 0.15s ease forwards";
    setTimeout(() => popup.remove(), 150);
  }, 2000);
}

function getProblemInfo() {
  const p = window.location.pathname;
  let m = p.match(/\/problemset\/problem\/(\d+)\/(\w+)/i);
  if (m) return { contestId: m[1], index: m[2].toUpperCase() };
  m = p.match(/\/contest\/(\d+)\/problem\/(\w+)/i);
  if (m) return { contestId: m[1], index: m[2].toUpperCase() };
  return null;
}

function getCleanHtml(original) {
  if (!original) return null;
  const clone = original.cloneNode(true);

  clone.querySelectorAll(".__ext-buttons").forEach((el) => el.remove());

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

function addCornerButton(container, label, onClick) {
  if (getComputedStyle(container).position === "static") {
    container.style.position = "relative";
  }

  const btn = document.createElement("button");
  btn.textContent = label;
  btn.className = "__ext-buttons";
  btn.style.position = "absolute";
  btn.style.top = "8px";
  btn.style.right = "8px";
  btn.style.zIndex = "9999";
  btn.style.padding = "10px 16px";
  btn.style.borderRadius = "8px";
  btn.style.cursor = "pointer";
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

if (window.location.pathname === "/problemset/submit") {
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
      const problemInput = document.querySelector('[name="submittedProblemCode"]');
      if (problemInput) {
        problemInput.value = contestId + index;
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
  if (post) {
    addCornerButton(post, "Send Editorial", async () => {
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
    div.style.display = "flex";
    div.style.padding = "0 0 8px 0";

    const btnContainer = document.createElement("div");
    btnContainer.className = "__ext-buttons";
    btnContainer.style.marginLeft = "auto";
    btnContainer.style.display = "flex";
    btnContainer.style.gap = "8px";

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
        window.location.href = "/problemset/submit";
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
      btn.style.setProperty("--bg", bg);
      btn.style.setProperty("--fg", fg);
    }

    const style = document.createElement("style");
    style.textContent = `
      .__ext-buttons button {
        min-width: 64px;
        padding: 6px 12px;
        border: 0;
        border-radius: 6px;
        background: var(--bg);
        color: var(--fg);
        font: 600 12px/1.2 system-ui, sans-serif;
        cursor: pointer;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
        transition: filter 0.12s, transform 0.12s;
      }
      .__ext-buttons button:hover { filter: brightness(1.1); transform: translateY(-1px); }
      .__ext-buttons button:active { filter: brightness(0.95); transform: none; }
      .__ext-buttons button:disabled { opacity: 0.45; cursor: default; filter: none; transform: none; }
    `;
    document.head.append(style);
    div.append(btnContainer);
  }
}

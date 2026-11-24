const SERVER = "http://localhost:27121";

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

function getStatementContainer() {
  return (
    document.querySelector("#task-statement .lang-en") ||
    document.querySelector("#task-statement")
  );
}

function getCleanHtml(original) {
  if (!original) return null;
  const clone = original.cloneNode(true);

  clone.querySelectorAll(".cph-buttons, .cph-btn").forEach((el) => el.remove());

  clone.querySelectorAll(".katex-display").forEach((display) => {
    const tex = display.querySelector('annotation[encoding="application/x-tex"]')?.textContent ?? "";
    display.replaceWith(document.createTextNode(`$$${tex}$$`));
  });

  clone.querySelectorAll(".katex").forEach((katex) => {
    const tex = katex.querySelector('annotation[encoding="application/x-tex"]')?.textContent ?? "";
    katex.replaceWith(document.createTextNode(`$${tex}$`));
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
  return getCleanHtml(getStatementContainer());
}

function getSampleParts() {
  const container = getStatementContainer();
  if (!container) return { inputs: [], outputs: [] };

  const inputs = [];
  const outputs = [];

  container.querySelectorAll(".part").forEach((part) => {
    const h3 = part.querySelector("h3");
    const pre = part.querySelector("pre");
    if (!h3 || !pre) return;

    const text = h3.textContent.trim();
    if (/^Sample Input \d+/.test(text)) inputs.push({ part, pre });
    else if (/^Sample Output \d+/.test(text)) outputs.push({ part, pre });
  });

  return { inputs, outputs };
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
  js: /^JavaScript \(Node\.js/i,
  cpp: /^C\+\+23 \(GCC/i,
  c: /^C23 \(GCC/i,
};

function selectLanguage(lang) {
  const pattern = LANG_OPTION_PATTERN[lang];
  const select = document.querySelector('select[name="data.LanguageId"]');
  if (!select) return false;

  const option = Array.from(select.options).find((o) => pattern.test(o.textContent.trim()));
  if (!option) return false;

  select.value = option.value;
  select.dispatchEvent(new Event("input", { bubbles: true }));
  select.dispatchEvent(new Event("change", { bubbles: true }));
  return true;
}

if (/^\/contests\/[^/]+\/tasks\/[^/]+/.test(window.location.pathname)) {
  const { inputs, outputs } = getSampleParts();

  if (inputs.length) {
    const firstInputPart = inputs[0].part;

    const btnContainer = document.createElement("div");
    btnContainer.className = "cph-buttons";

    let singleTest = false;

    if (inputs.length > 1) {
      const parse = (pre) => pre.textContent.trim();

      const consolidateBtn = document.createElement("button");
      consolidateBtn.textContent = "Consolidate Tests";

      consolidateBtn.addEventListener("click", function () {
        singleTest = true;

        const { inputs, outputs } = getSampleParts();

        const inputContent = [inputs.length, parse(inputs[0].pre)];
        for (let i = 1; i < inputs.length; i++) {
          inputContent.push(parse(inputs[i].pre));
          inputs[i].part.remove();
        }
        inputs[0].pre.textContent = inputContent.join("\n") + "\n";

        const outputContent = [parse(outputs[0].pre)];
        for (let i = 1; i < outputs.length; i++) {
          outputContent.push(parse(outputs[i].pre));
          outputs[i].part.remove();
        }
        outputs[0].pre.textContent = outputContent.join("\n") + "\n";

        this.disabled = true;
      });

      btnContainer.append(consolidateBtn);
    }

    const localBtn = document.createElement("button");
    localBtn.textContent = "Local";

    localBtn.addEventListener("click", async () => {
      const { inputs, outputs } = getSampleParts();
      try {
        await fetch(`${SERVER}/write`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            input: inputs[0].pre.textContent.trim(),
            output: outputs[0].pre.textContent.trim(),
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
      btn.addEventListener("click", async () => {
        let code;
        try {
          const params = new URLSearchParams({ lang });
          if (singleTest) params.set("singleTest", "1");
          code = await fetch(`${SERVER}/code?${params}`).then((r) => r.text());
        } catch {
          showPopup("Server not running", true);
          return;
        }
        if (!selectLanguage(lang)) {
          showPopup("Language option not found", true);
          return;
        }
        if (document.querySelector(".ace_editor")) {
          chrome.runtime.sendMessage({ type: "setAceCode", code });
          showPopup("Ready to submit");
        } else {
          showPopup("Editor not found", true);
        }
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

    firstInputPart.before(btnContainer);
  }
}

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

function getStatementContainer() {
  return (
    document.querySelector("#task-statement .lang-en") ||
    document.querySelector("#task-statement")
  );
}

function getCleanHtml(original) {
  if (!original) return null;
  const clone = original.cloneNode(true);

  clone.querySelectorAll(".__ext-buttons").forEach((el) => el.remove());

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
    btnContainer.className = "__ext-buttons";
    btnContainer.style.display = "flex";
    btnContainer.style.gap = "8px";
    btnContainer.style.margin = "0 0 8px 0";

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
    firstInputPart.before(btnContainer);
  }
}

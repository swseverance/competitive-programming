const SERVER = "http://localhost:27121/write";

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
  #__popup.success { background: #22c55e; }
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

const div = document.querySelector(".sample-tests .section-title");

if (div) {
  div.style.display = "flex";
  div.style.padding = "0 0 8px 0";

  const btnContainer = document.createElement("div");
  btnContainer.style.marginLeft = "auto";
  btnContainer.style.display = 'flex';
  btnContainer.style.gap = '8px';

  const inputs = Array.from(document.querySelectorAll(".sample-tests .input pre"));
  const input = inputs.shift();

  if (inputs.length) {
    const parse = (el) => el.innerHTML.replace(/<br\s*\/?>$/i, "").trim();

    const consolidateBtn = document.createElement("button");
    consolidateBtn.textContent = "Consolidate Tests";

    consolidateBtn.addEventListener("click", function () {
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
  localBtn.textContent = "→ local";

  localBtn.addEventListener("click", async () => {
    const inputPre = document.querySelector(".sample-tests .input pre");
    const outputPre = document.querySelector(".sample-tests .output pre");
    try {
      await fetch(SERVER, {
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

  btnContainer.append(localBtn);
  div.append(btnContainer);
}

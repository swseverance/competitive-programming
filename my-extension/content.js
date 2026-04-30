const inputs = Array.from(document.querySelectorAll(".sample-tests .input pre"));

const input = inputs.shift();

if (inputs.length) {
  const parse = (input) => input.innerHTML.replace(/<br\s*\/?>$/i, '').trim();

  const button = document.createElement("button");

  button.append("Consolidate Tests");

  button.addEventListener("click", function () {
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

  const div = document.querySelector(".sample-tests .section-title");
  div.style.display = "flex";
  div.style["justify-content"] = "space-between";
  div.style.padding = "0 0 8px 0";
  div.append(button);
}

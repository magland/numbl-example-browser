import { executeCode } from "numbl";

const codeEl = document.getElementById("code");
const outputEl = document.getElementById("output");
const runBtn = document.getElementById("run");

runBtn.addEventListener("click", () => {
  const code = codeEl.value;
  outputEl.textContent = "";

  try {
    const result = executeCode(code, {
      onOutput: (text) => {
        outputEl.textContent += text;
      },
    });

    if (result.output.length === 0) {
      outputEl.textContent = "(no output)";
    }
  } catch (e) {
    outputEl.textContent = "Error: " + e.message;
  }
});

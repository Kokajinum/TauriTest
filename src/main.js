import { invoke } from "@tauri-apps/api/core";

let greetInputEl;
let greetMsgEl;

async function greet() {
  const name = greetInputEl.value.trim();
  if (!name) return;

  try {
    greetMsgEl.textContent = await invoke("greet", { name });
  } catch (err) {
    greetMsgEl.textContent = `Chyba: ${err}`;
  }
}

window.addEventListener("DOMContentLoaded", () => {
  greetInputEl = document.querySelector("#greet-input");
  greetMsgEl = document.querySelector("#greet-msg");

  document.querySelector("#greet-form").addEventListener("submit", (e) => {
    e.preventDefault();
    greet();
  });
});

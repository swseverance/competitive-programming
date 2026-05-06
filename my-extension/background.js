chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg.type === "setAceCode") {
    chrome.scripting.executeScript({
      target: { tabId: sender.tab.id },
      world: "MAIN",
      func: (code) => {
        ace.edit(document.querySelector(".ace_editor")).setValue(code, -1);
      },
      args: [msg.code],
    }).catch((e) => console.error("executeScript failed:", e));
  }
});

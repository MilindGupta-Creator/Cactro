document.addEventListener("mouseup", function () {
    const selectedText = window.getSelection().toString().trim();
    if (selectedText.length > 0) {
      showSavePopup(selectedText);
    }
  });
  
  function showSavePopup(text) {
    let popup = document.createElement("div");
    popup.innerText = "Save Highlight?";
    popup.style.position = "absolute";
    popup.style.top = `${window.getSelection().getRangeAt(0).getBoundingClientRect().bottom + window.scrollY}px`;
    popup.style.left = `${window.getSelection().getRangeAt(0).getBoundingClientRect().left + window.scrollX}px`;
    popup.style.padding = "6px";
    popup.style.background = "yellow";
    popup.style.border = "1px solid black";
    popup.style.cursor = "pointer";
    popup.style.zIndex = 9999;
  
    document.body.appendChild(popup);
  
    popup.addEventListener("click", () => {
      chrome.runtime.sendMessage({ action: "saveHighlight", text });
      popup.remove();
    });
  
    setTimeout(() => popup.remove(), 3000);
  }
  
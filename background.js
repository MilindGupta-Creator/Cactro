chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "saveHighlight") {
      chrome.storage.local.get({ highlights: [] }, (data) => {
        const updated = [...data.highlights, message.text];
        chrome.storage.local.set({ highlights: updated });
      });
    }
  });
  
function loadHighlights() {
    chrome.storage.local.get({ highlights: [] }, (data) => {
      const list = document.getElementById("highlightList");
      list.innerHTML = "";
      data.highlights.forEach((text, idx) => {
        const div = document.createElement("div");
        div.className = "highlight-item";
        div.innerHTML = `
          <span>${text}</span>
          <button class="delete-btn" data-idx="${idx}" title="Delete highlight">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/>
            </svg>
          </button>
        `;
        list.appendChild(div);
      });
    });
  }
  
  document.addEventListener("click", (e) => {
    // Find the closest button element (handles clicks on SVG icons inside buttons)
    const button = e.target.closest('button');
    if (button && button.dataset.idx) {
      const idx = Number(button.dataset.idx);
      chrome.storage.local.get({ highlights: [] }, (data) => {
        data.highlights.splice(idx, 1);
        chrome.storage.local.set({ highlights: data.highlights }, loadHighlights);
      });
    }
  });
  
  document.getElementById("summarizeBtn").addEventListener("click", async () => {
    chrome.storage.local.get({ highlights: [] }, async (data) => {
      const text = data.highlights.join("\n");
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer YOUR_OPENAI_KEY"
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: "Summarize: " + text }]
        })
      });
      const result = await res.json();
      document.getElementById("summary").innerText =
        result.choices[0].message.content;
    });
  });
  
  loadHighlights();
  
document.getElementById("extract").addEventListener("click", async () => {
  const rawUrls = document.getElementById("urls").value.trim();
  const urls = rawUrls.split("\n").filter(u => u.trim() !== "");
  const outputBox = document.getElementById("output");
  outputBox.textContent = "Processing...\n";

  const results = [];

  for (let url of urls) {
    const tab = await chrome.tabs.create({ url, active: false });

    // Wait a bit to let LinkedIn load content
    await new Promise(resolve => setTimeout(resolve, 4000));

    const [result] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const descEl = document.querySelector('.feed-shared-update-v2__description');
        return descEl ? descEl.innerText.trim() : "❌ No post content found.";
      }
    });

    chrome.tabs.remove(tab.id);
    results.push(`🔗 ${url}\n📝 ${result.result}\n`);
    outputBox.textContent = results.join("\n--------------------------\n");
  }
});

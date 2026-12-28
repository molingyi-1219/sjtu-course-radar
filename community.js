(() => {
  const clean = s => (s || '').replace(/\s+/g, ' ').trim();
  const scan = () => {
    const rows = [];
    for (const a of document.querySelectorAll('a[href*="/course/"]')) {
      const text = clean(a.innerText), href = a.href;
      const m = text.match(/\b([A-Z][A-Z0-9_-]*\d[A-Z0-9_-]*)\b\s+(.+?)\s+(\d(?:\.\d+)?)\s+(\d+)\s*条点评/);
      if (!m) continue;
      const teacher = m[2].trim();
      if (!rows.some(x => x.link === href)) rows.push({code:m[1], teacher, score:Number(m[3]), reviews:Number(m[4]), link:href, source:'community'});
    }
    chrome.storage.local.set({community: rows, communityAt: Date.now()});
  };
  chrome.runtime.onMessage.addListener(m => { if (m.type === 'scan') scan(); });
  setTimeout(scan, 1200);
})();

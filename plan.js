(() => {
  const clean = s => (s || '').replace(/\s+/g, ' ').trim();
  const scan = () => {
    const rows = [];
    for (const el of document.querySelectorAll('body *')) {
      const t = clean(el.innerText);
      const m = t.match(/([A-Z][A-Z0-9_-]*\d[A-Z0-9_-]*)\s+(.{2,40}?)\s+(周[一二三四五六日天])\s*([0-9一二三四五六七八九十-]+)\s*节/);
      if (!m || el.children.length > 3) continue;
      const row = {code:m[1], name:m[2].trim(), day:m[3], period:m[4], text:t, source:'plan'};
      if (!rows.some(x => x.code === row.code && x.day === row.day && x.period === row.period)) rows.push(row);
    }
    chrome.storage.local.set({plan: rows, planAt: Date.now()});
  };
  chrome.runtime.onMessage.addListener(m => { if (m.type === 'scan') scan(); });
  setTimeout(scan, 1500);
})();

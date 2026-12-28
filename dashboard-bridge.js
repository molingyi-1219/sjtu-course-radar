async function bridge(){
  const s=await chrome.storage.local.get(['community','plan','communityAt','planAt']);
  localStorage.setItem('sjtu-radar',JSON.stringify(s));
  window.dispatchEvent(new Event('sjtu-radar-updated'));
}
bridge();
chrome.storage.onChanged.addListener(bridge);

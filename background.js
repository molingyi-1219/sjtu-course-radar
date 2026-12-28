chrome.runtime.onInstalled.addListener(() => chrome.alarms.create('refresh', {periodInMinutes: 5}));
chrome.alarms.onAlarm.addListener(async () => {
  const tabs = await chrome.tabs.query({url: ['https://course.sjtu.plus/*','https://geek.sjtu.edu.cn/course-plus/*']});
  for (const tab of tabs) chrome.tabs.sendMessage(tab.id, {type:'scan'}).catch(()=>{});
});

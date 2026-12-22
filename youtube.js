(() => {
  const skipSelectors = [
    ".ytp-ad-skip-button",
    ".ytp-skip-ad-button",
    ".ytp-ad-skip-button-modern",
    'button[aria-label="Skip ad"]',
    'button[aria-label="Skip ads"]',
    'button[aria-label="Skip Ads"]'
  ];

  function clickSkipButton() {
    const button = document.querySelector(skipSelectors.join(","));
    if (button instanceof HTMLElement && !button.hasAttribute("disabled")) {
      button.click();
    }
  }

  let updateScheduled = false;
  function scheduleUpdate() {
    if (updateScheduled) return;
    updateScheduled = true;
    requestAnimationFrame(() => {
      updateScheduled = false;
      clickSkipButton();
    });
  }

  const observer = new MutationObserver(scheduleUpdate);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("yt-navigate-finish", scheduleUpdate);
  clickSkipButton();
})();

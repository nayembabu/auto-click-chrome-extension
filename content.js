let clickInterval = null;
let isRunning = false;
let clickOrder = 0; // 0 = bottom, 1 = top

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'startClicking') {
    startAutoClicking(
      request.bottomSelector,
      request.topSelector,
      request.interval
    );
  } else if (request.action === 'stopClicking') {
    stopAutoClicking();
  }
});

function startAutoClicking(bottomSelector, topSelector, interval) {
  if (isRunning) {
    console.log('Clicking already running');
    return;
  }

  isRunning = true;
  clickOrder = 0;

  clickInterval = setInterval(() => {
    try {
      if (clickOrder === 0) {
        // Click bottom element
        const bottomElement = document.querySelector(bottomSelector);
        if (bottomElement) {
          bottomElement.click();
          console.log('Clicked bottom element');
        } else {
          console.error('Bottom element not found:', bottomSelector);
        }
        clickOrder = 1;
      } else {
        // Click top element
        const topElement = document.querySelector(topSelector);
        if (topElement) {
          topElement.click();
          console.log('Clicked top element');
        } else {
          console.error('Top element not found:', topSelector);
        }
        clickOrder = 0;
      }
    } catch (error) {
      console.error('Error clicking element:', error);
    }
  }, interval);

  console.log('Auto clicking started');
}

function stopAutoClicking() {
  if (clickInterval) {
    clearInterval(clickInterval);
    clickInterval = null;
    isRunning = false;
    clickOrder = 0;
    console.log('Auto clicking stopped');
  }
}
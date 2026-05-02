document.getElementById('startBtn').addEventListener('click', startClicking);
document.getElementById('stopBtn').addEventListener('click', stopClicking);

function startClicking() {
    const bottomSelector = document.getElementById('bottomSelector').value;
    const topSelector = document.getElementById('topSelector').value;
    const interval = parseInt(document.getElementById('interval').value);

    if (!bottomSelector || !topSelector) {
        alert('Please enter both selectors');
        return;
    }

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, {
            action: 'startClicking',
            bottomSelector: bottomSelector,
            topSelector: topSelector,
            interval: interval
        });
    });

    updateStatus(true);
}

function stopClicking() {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, {
            action: 'stopClicking'
        });
    });

    updateStatus(false);
}

function updateStatus(isActive) {
    const statusDiv = document.getElementById('status');
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');

    if (isActive) {
        statusDiv.textContent = 'Running...';
        statusDiv.classList.remove('inactive');
        statusDiv.classList.add('active');
        startBtn.disabled = true;
        stopBtn.disabled = false;
    } else {
        statusDiv.textContent = 'Not Running';
        statusDiv.classList.remove('active');
        statusDiv.classList.add('inactive');
        startBtn.disabled = false;
        stopBtn.disabled = true;
    }
}
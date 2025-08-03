document.addEventListener('DOMContentLoaded', () => {
    const analyzeBtn = document.getElementById('analyzeBtn');
    const resultDiv = document.getElementById('result');
    const loader = document.getElementById('loader');
    const apiKeyInput = document.getElementById('apiKey');
    const saveKeyBtn = document.getElementById('saveKey');

    // Tải API key đã lưu khi mở popup
    chrome.storage.sync.get(['geminiApiKey'], (result) => {
        if (result.geminiApiKey) {
            apiKeyInput.value = result.geminiApiKey;
        }
    });

    // Lưu API Key
    saveKeyBtn.addEventListener('click', () => {
        const apiKey = apiKeyInput.value.trim();
        if (apiKey) {
            chrome.storage.sync.set({ geminiApiKey: apiKey }, () => {
                alert('API Key đã được lưu!');
            });
        } else {
            alert('Vui lòng nhập API Key.');
        }
    });

    analyzeBtn.addEventListener('click', () => {
        resultDiv.textContent = '';
        loader.style.display = 'block';
        analyzeBtn.disabled = true;

        // Gửi yêu cầu phân tích đến background script
        chrome.runtime.sendMessage({ action: "analyze_chart" }, (response) => {
            loader.style.display = 'none';
            analyzeBtn.disabled = false;
            if (response && response.success) {
                resultDiv.textContent = response.analysis;
            } else {
                resultDiv.textContent = 'Lỗi: ' + (response ? response.error : 'Không nhận được phản hồi.');
            }
        });
    });
});
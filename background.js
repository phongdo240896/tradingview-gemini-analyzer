async function analyzeImageWithGemini(dataUrl, apiKey) {
    // --- THAY ĐỔI QUAN TRỌNG ---
    // Cập nhật lên phiên bản API v1 và model mới nhất có khả năng xử lý ảnh
    const modelName = "gemini-1.5-pro-latest";
    const apiUrl = `https://generativelanguage.googleapis.com/v1/models/${modelName}:generateContent?key=${apiKey}`;

    // Loại bỏ phần tiền tố "data:image/jpeg;base64,"
    const base64Data = dataUrl.split(',')[1];

    // Câu lệnh yêu cầu AI phân tích (có thể giữ nguyên hoặc cải thiện)
    const prompt = `
        Hãy đóng vai là một nhà phân tích kỹ thuật chứng khoán chuyên nghiệp của Việt Nam.
        Dựa vào hình ảnh biểu đồ này, hãy đưa ra một phân tích chi tiết:
        1.  Xác định xu hướng chính (tăng, giảm, hay đi ngang).
        2.  Phân tích các mẫu hình nến quan trọng gần đây.
        3.  Phân tích các chỉ báo kỹ thuật có trên biểu đồ (ví dụ: RSI, Moving Averages).
        4.  Xác định các vùng hỗ trợ và kháng cự quan trọng.
        5.  Đưa ra một nhận định tổng quan và tín hiệu giao dịch tiềm năng (mua, bán, hay chờ đợi) với lý do rõ ràng.
        Phân tích một cách khách quan, súc tích và chuyên nghiệp.
    `;

    const body = {
        "contents": [{
            "parts": [
                { "text": prompt },
                {
                    "inline_data": {
                        "mime_type": "image/jpeg",
                        "data": base64Data
                    }
                }
            ]
        }]
    };

    const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });

    if (!response.ok) {
        const errorData = await response.json();
        console.error("Gemini API Error Response:", errorData);
        throw new Error(`Lỗi API Gemini: ${errorData.error.message}`);
    }

    const data = await response.json();
    // Cấu trúc phản hồi của API vẫn giữ nguyên trong trường hợp này
    if (data.candidates && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0].text) {
         return data.candidates[0].content.parts[0].text;
    } else {
        console.error("Unexpected response structure:", data);
        throw new Error("Không thể trích xuất phân tích từ phản hồi của API. Vui lòng kiểm tra console log trong phần background của extension.");
    }
}
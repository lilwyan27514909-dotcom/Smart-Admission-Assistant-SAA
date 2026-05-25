<?php
// إعداد ترويسة الصفحة لدعم الترميز العالمي والـ JSON
header('Content-Type: application/json; charset=utf-8');

// حماية الصفحة: التحقق من أن الطلب قادم عبر POST ويحتوي على نص
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || empty($_POST['message'])) {
    echo json_encode(['reply' => 'طلب غير مسموح به.']);
    exit;
}

$userMessage = $_POST['message'];

// تم وضع مفتاح الـ API الخاص بك هنا مباشرة
$apiKey = "AIzaSyDPfNW-8yv9AK0uqKmWZ09Icl8kCee57ww"; 

// رابط الاتصال بنموذج Gemini 1.5 Flash السريع والمثالي للمحادثات الفورية
$apiUrl = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" . $apiKey;

// إعداد بنية البيانات (JSON Payload) طبقاً لمتطلبات جوجل جيمني
$data = [
    "contents" => [
        [
            "parts" => [
                ["text" => $userMessage]
            ]
        ]
    ]
];

// فتح اتصال cURL لإرسال الطلب الخارجي (مسموح به في InfinityFree لخوادم جوجل)
$ch = curl_init($apiUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));

// تنفيذ الطلب واستقبال النتيجة الرقمية والنصية
$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

// فحص نجاح العملية
if ($httpCode === 200) {
    $result = json_decode($response, true);
    
    // فحص بنية الـ JSON المستلمة واستخراج نص الإجابة بدقة
    if (isset($result['candidates'][0]['content']['parts'][0]['text'])) {
        $aiReply = $result['candidates'][0]['content']['parts'][0]['text'];
    } else {
        $aiReply = 'تلقيت رداً فارغاً من خوادم الذكاء الاصطناعي.';
    }
    
    echo json_encode(['reply' => $aiReply]);
} else {
    // إرجاع تفاصيل كود الخطأ للمساعدة في تتبع المشاكل إن وجدت
    echo json_encode(['reply' => 'عذراً، واجه السيرفر مشكلة بالاتصال بـ Gemini. كود الاستجابة: ' . $httpCode]);
}

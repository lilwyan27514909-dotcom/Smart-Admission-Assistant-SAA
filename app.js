
const chatBox = document.getElementById('chatBox');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

// تفعيل زر الإرسال عند النقر بالماوس
sendBtn.addEventListener('click', sendMessage);

// تفعيل الإرسال عند الضغط على زر Enter
userInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return; 

    // 1. عرض رسالة الطالب في الواجهة
    appendMessage(text, 'user-msg');
    userInput.value = ''; 

    // 2. إظهار مؤشر الانتظار
    const loadingId = appendMessage('جاري معالجة استفسارك والتحقق من النظام...', 'bot-msg');

    // 3. محاكاة الرد بعد ثانية واحدة
    setTimeout(() => {
        const botResponse = generateSmartResponse(text);
        document.getElementById(loadingId).innerText = botResponse;
    }, 800);
}

// الخوارزمية المرنة للرد على أي سؤال
function generateSmartResponse(input) {
    const text = input.toLowerCase().trim();
    const match = text.match(/\d+/); // استخراج أي رقم (نسبة مئوية)
    
    // أولاً: إذا أرسل المستخدم رقماً (نسبته التحصيلية)
    if (match) {
        const grade = parseInt(match[0]);
        
        const majors = [
            { name: "قسم العلوم الطبية", min: 90 },
            { name: "علوم الحاسوب", min: 80 },
            { name: "الهندسة", min: 70 },
            { name: "تقنية المعلومات", min: 60 },
            { name: "نظم المعلومات", min: 60 },
            { name: "آداب إنجليزية", min: 50 }
        ];

        let eligibleMajors = [];

        majors.forEach(major => {
            if (grade >= major.min) {
                eligibleMajors.push(`- ${major.name}`);
            }
        });

        if (eligibleMajors.length > 0) {
            return `بناءً على تحليل نسبتك (${grade}%)، التخصصات المتاحة لك فوراً هي:\n${eligibleMajors.join('\n')}\n\nيمكنك البدء في إجراءات التسجيل الآن.`;
        } else {
            return `نسبتك الحالية (${grade}%) أقل من الحد الأدنى للقبول في أي تخصص (أقل حد لدينا هو 50% لقسم الآداب).`;
        }
    }

    // ثانياً: إذا سأل عن النسب، الشروط، التخصصات، أو الأقسام بأي صيغة (مثل: كم نسبة القبول؟)
    if (text.includes('نسب') || text.includes('شرط') || text.includes('تخصص') || text.includes('قسم') || text.includes('أقسام') || text.includes('المتاحة') || text.includes('وش في') || text.includes('كم')) {
        return `إليك دليل التخصصات المتاحة ونسب القبول المعتمدة لهذا العام:

1. قسم العلوم الطبية: (90% فما فوق)
2. علوم الحاسوب: (80% فما فوق)
3. الهندسة: (70% فما فوق)
4. تقنية المعلومات: (60% فما فوق)
5. نظم المعلومات: (60% فما فوق)
6. آداب إنجليزية: (50% فما فوق)

فضلاً، أدخل نسبتك المئوية مباشرة لأقوم بتقديم تحليل دقيق لأهليتك!`;
    }

    // ثالثاً: التحيات والترحيب
    if (text.includes('مرحبا') || text.includes('أهلا') || text.includes('سلام') || text.includes('هلا') || text.includes('صباح') || text.includes('مساء')) {
        return "مرحباً بك في نظام مساعد القبول الذكي (SAA)! كيف يمكنني مساعدتك اليوم؟ يمكنك الاستفسار عن التخصصات أو كتابة نسبتك المئوية مباشرة لأحللها لك.";
    }

    // رابعاً: الرد العام الذكي (بدل الرفض، يجيب بإعطاء معلومات عامة ويوجه الطالب)
    return `مرحباً بك. لتوجيهك بشكل صحيح حول شؤون القبول والتسجيل، يرجى تزويدي بنسبتك المئوية (مثال: 85)، أو استفسر عن تخصص معين (مثل: ما هي شروط الهندسة؟) لأتمكن من إجابتك بدقة وفوراً.`;
}

// دالة إضافة الرسائل
function appendMessage(text, className) {
    const messageDiv = document.createElement('div');
    const id = 'msg-' + Date.now();
    messageDiv.id = id;
    messageDiv.className = `message ${className}`;
    messageDiv.innerText = text;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    return id;
}

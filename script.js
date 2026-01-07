// פונקציות משותפות לאתר שבעת הבניינים

// טעינת תפריט ניווט לכל דף
function loadNavigation() {
    const nav = document.querySelector('nav');
    if (nav) {
        nav.innerHTML = `
            <h1>שבעת הבניינים בעברית</h1>
            <ul>
                <li><a href="index.html">דף בית</a></li>
                <li><a href="poal-ve-binyan.html">פועל ובניין</a></li>
                <li><a href="shoresh.html">השורש</a></li>
                <li><a href="guf.html">גוף הפועל</a></li>
                <li><a href="zman.html">זמן הפועל</a></li>
                <li><a href="binyan-paal.html">פָּעַל</a></li>
                <li><a href="binyan-nifal.html">נִפְעַל</a></li>
                <li><a href="binyan-piel.html">פִּעֵל</a></li>
                <li><a href="binyan-pual.html">פֻּעַל</a></li>
                <li><a href="binyan-hifil.html">הִפְעִיל</a></li>
                <li><a href="binyan-hufal.html">הֻפְעַל</a></li>
                <li><a href="binyan-hitpael.html">הִתְפַּעֵל</a></li>
                <li><a href="nikud.html">כללי ניקוד</a></li>
                <li><a href="poal-ve-savil.html">פעיל וסביל</a></li>
                <li><a href="nituah.html">ניתוח פועל</a></li>
                <li><a href="trgul.html">תרגול</a></li>
            </ul>
        `;
    }
}

// בדיקת תשובות בתרגול
function checkAnswer(questionId, correctAnswer, userAnswer) {
    const feedback = document.getElementById(`feedback-${questionId}`) || document.getElementById(`feedback-q${questionId}`);
    if (!feedback) return false;
    
    if (userAnswer.toLowerCase().trim() === correctAnswer.toLowerCase().trim()) {
        feedback.className = 'feedback correct';
        feedback.textContent = '✓ תשובה נכונה! כל הכבוד!';
        return true;
    } else {
        feedback.className = 'feedback incorrect';
        feedback.textContent = `✗ תשובה שגויה. התשובה הנכונה היא: ${correctAnswer}`;
        return false;
    }
}

// בדיקת בחירה מרובת אפשרויות
function checkMultipleChoice(questionId, correctAnswer) {
    const selected = document.querySelector(`input[name="q${questionId}"]:checked`);
    const feedback = document.getElementById(`feedback-${questionId}`);
    
    if (!selected) {
        feedback.className = 'feedback incorrect';
        feedback.textContent = 'אנא בחר תשובה';
        return false;
    }
    
    if (selected.value === correctAnswer) {
        feedback.className = 'feedback correct';
        feedback.textContent = '✓ תשובה נכונה! כל הכבוד!';
        return true;
    } else {
        feedback.className = 'feedback incorrect';
        feedback.textContent = `✗ תשובה שגויה. נסה שוב!`;
        return false;
    }
}

// בדיקת כל התשובות בדף תרגול
function checkAllAnswers() {
    let correct = 0;
    let total = 0;
    
    // בדיקת שאלות פתוחות
    const textInputs = document.querySelectorAll('input[type="text"][data-answer]');
    textInputs.forEach(input => {
        total++;
        const questionId = input.id;
        const correctAnswer = input.getAttribute('data-answer');
        if (checkAnswer(questionId, correctAnswer, input.value)) {
            correct++;
        }
    });
    
    // בדיקת שאלות בחירה
    const radioGroups = document.querySelectorAll('input[type="radio"][data-correct="true"]');
    const checkedGroups = new Set();
    radioGroups.forEach(radio => {
        const name = radio.name;
        if (!checkedGroups.has(name)) {
            total++;
            checkedGroups.add(name);
            const questionId = name.replace('q', '');
            if (checkMultipleChoice(questionId, radio.value)) {
                correct++;
            }
        }
    });
    
    // הצגת סיכום
    const summary = document.getElementById('summary');
    if (summary) {
        summary.innerHTML = `
            <div class="info-box">
                <h3>סיכום התרגול</h3>
                <p>ענית נכון על ${correct} מתוך ${total} שאלות</p>
                <p>הציון שלך: ${Math.round((correct / total) * 100)}%</p>
            </div>
        `;
    }
}

// טעינת הניווט כשהדף נטען
document.addEventListener('DOMContentLoaded', function() {
    loadNavigation();
});


const questions = [
    {
        q: "What does CPU stand for?",
        options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Central Processor Unit"],
        answer: 1
    },
    {
        q: "Which data structure uses FIFO?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        answer: 1
    },
    {
        q: "Which language is used for web apps?",
        options: ["PHP", "Python", "JavaScript", "All of the above"],
        answer: 3
    },
    {
        q: "What is the full form of DBMS?",
        options: ["Database Management System", "Data Backup Management System", "Database Maintenance Service", "Data Binary Management System"],
        answer: 0
    },
    {
        q: "Which one is not a programming language?",
        options: ["HTML", "Java", "Python", "C++"],
        answer: 0
    },
    {
        q: "What is the time complexity of binary search?",
        options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"],
        answer: 1
    },
    {
        q: "What protocol does HTTP use?",
        options: ["TCP", "UDP", "FTP", "SMTP"],
        answer: 0
    },
    {
        q: "Which of these is a NoSQL database?",
        options: ["MySQL", "MongoDB", "Oracle", "PostgreSQL"],
        answer: 1
    },
    {
        q: "Which keyword is used to create a class in Java?",
        options: ["define", "class", "struct", "new"],
        answer: 1
    },
    {
        q: "Which OS is developed by Apple?",
        options: ["Windows", "Android", "iOS", "Linux"],
        answer: 2
    },
    {
        q: "Which of these is a frontend framework?",
        options: ["Angular", "Django", "Spring", "Flask"],
        answer: 0
    },
    {
        q: "Which of the following is a cloud platform?",
        options: ["Git", "AWS", "npm", "Linux"],
        answer: 1
    },
    {
        q: "What does CSS stand for?",
        options: ["Computer Style Sheet", "Cascading Style Sheet", "Creative Style Sheet", "Colorful Style Sheet"],
        answer: 1
    },
    {
        q: "Which of these is not an OOP concept?",
        options: ["Inheritance", "Encapsulation", "Compilation", "Polymorphism"],
        answer: 2
    },
    {
        q: "Which operator is used for 'not equal' in Java?",
        options: ["!=", "==", "<>", "==="],
        answer: 0
    }
];

let currentIndex = 0;
let score = 0;
let totalTime = 30 * 60; // 30 mins in seconds

function startQuiz() {
    showQuestions();
    setInterval(updateTimer, 1000);
    setTimeout(autoSubmit, totalTime * 1000);
}

function updateTimer() {
    const t = document.getElementById('timer');
    if (totalTime <= 0) return;
    totalTime--;
    const mins = Math.floor(totalTime / 60);
    const secs = totalTime % 60;
    t.textContent = `Time Left: ${mins}:${secs < 10 ? '0' + secs : secs}`;
}

function showQuestions() {
    const container = document.getElementById('quiz-container');
    container.innerHTML = '';
    questions.forEach((q, idx) => {
        const div = document.createElement('div');
        div.className = 'question';
        div.innerHTML = `<strong>Q${idx + 1}. ${q.q}</strong><br>` + 
            q.options.map((opt, i) =>
                `<label><input type="radio" name="q${idx}" value="${i}"> ${opt}</label><br>`
            ).join('');
        container.appendChild(div);
    });
}

function finishQuiz() {
    alert("Quiz Finished! Submitting...");
    location.href = "result.jsp";
}

function autoSubmit() {
    alert("Time's up! Auto-submitting your quiz.");
    location.href = "result.jsp";
}

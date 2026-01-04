(() => {
    const questions = [
        {
            question: "Which language is used for styling web pages?",
            answers: [
                { text: "HTML", correct: false },
                { text: "JQuery", correct: false },
                { text: "CSS", correct: true },
                { text: "XML", correct: false }
            ]
        },
        {
            question: "Which is not a JavaScript Framework?",
            answers: [
                { text: "Python Script", correct: true },
                { text: "JQuery", correct: false },
                { text: "Django", correct: false },
                { text: "NodeJS", correct: false }
            ]
        },
        {
            question: "Which is used for Connect To Database?",
            answers: [
                { text: "PHP", correct: true },
                { text: "HTML", correct: false },
                { text: "JS", correct: false },
                { text: "All", correct: false }
            ]
        },
        {
            question: "What does HTML stand for?",
            answers: [
                { text: "Hypertext Markup Language", correct: true },
                { text: "Hyperlink and Text Markup Language", correct: false },
                { text: "Home Tool Markup Language", correct: false },
                { text: "Hypertext Machine Language", correct: false }
            ]
        }
    ];

    const questionElement = document.getElementById('question');
    const answerButtonsElement = document.getElementById('answer-buttons');
    const nextButton = document.getElementById('next-btn');
    const progressBar = document.getElementById('progress-bar');
    const quizBody = document.getElementById('quiz-body');
    const resultContainer = document.getElementById('result-container');
    const scoreVal = document.getElementById('score-val');
    const totalVal = document.getElementById('total-val');
    const feedbackText = document.getElementById('feedback-text');
    const restartButton = document.getElementById('restart-btn');

    let currentQuestionIndex = 0;
    let score = 0;

    const startQuiz = () => {
        currentQuestionIndex = 0;
        score = 0;
        quizBody.classList.remove('hide');
        resultContainer.classList.add('hide');
        showQuestion();
    };

    const updateProgress = () => {
        const progress = ((currentQuestionIndex) / questions.length) * 100;
        progressBar.style.width = `${progress}%`;
    };

    const resetState = () => {
        nextButton.classList.add('hide');
        while (answerButtonsElement.firstChild) {
            answerButtonsElement.removeChild(answerButtonsElement.firstChild);
        }
    };

    const showQuestion = () => {
        resetState();
        updateProgress();
        const currentQuestion = questions[currentQuestionIndex];
        questionElement.innerText = currentQuestion.question;

        currentQuestion.answers.forEach(answer => {
            const button = document.createElement('button');
            button.innerText = answer.text;
            button.classList.add('btn');
            if (answer.correct) button.dataset.correct = "true";
            button.addEventListener('click', selectAnswer);
            answerButtonsElement.appendChild(button);
        });
    };

    const selectAnswer = (e) => {
        const selectedButton = e.target;
        const isCorrect = selectedButton.dataset.correct === "true";
        
        if (isCorrect) {
            score++;
            selectedButton.classList.add('correct');
        } else {
            selectedButton.classList.add('wrong');
        }

        Array.from(answerButtonsElement.children).forEach(button => {
            if (button.dataset.correct === "true") {
                button.classList.add('correct');
            }
            button.disabled = true;
        });

        nextButton.classList.remove('hide');
    };

    const showScore = () => {
        progressBar.style.width = '100%';
        quizBody.classList.add('hide');
        resultContainer.classList.remove('hide');
        scoreVal.innerText = score;
        totalVal.innerText = `/ ${questions.length}`;
        
        const percentage = (score / questions.length) * 100;
        if (percentage === 100) feedbackText.innerText = "Perfect! You're a Master!";
        else if (percentage >= 70) feedbackText.innerText = "Excellent Work!";
        else if (percentage >= 50) feedbackText.innerText = "Good job, keep practicing!";
        else feedbackText.innerText = "Don't give up, try again!";
    };

    nextButton.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showScore();
        }
    });

    restartButton.addEventListener('click', startQuiz);

    startQuiz();
})();

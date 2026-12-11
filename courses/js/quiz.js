
/* =========================================
   FINAL COURSE QUIZ
========================================= */

const quizQuestions = {

    python: [
        {
            question: "Which keyword is used to define a function in Python?",
            options: ["function", "def", "fun", "define"],
            answer: 1
        },
        {
            question: "Which data type stores True or False?",
            options: ["int", "str", "bool", "float"],
            answer: 2
        },
        {
            question: "Which symbol is used for comments in Python?",
            options: ["//", "#", "/*", "--"],
            answer: 1
        },
        {
            question: "Which collection stores key-value pairs?",
            options: ["List", "Tuple", "Dictionary", "Set"],
            answer: 2
        },
        {
            question: "Which loop is commonly used to iterate over a sequence?",
            options: ["for", "switch", "case", "goto"],
            answer: 0
        }
    ]

};


/* =========================================
   QUIZ STATE
========================================= */

let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let quizContainer = null;




/* =========================================
   OPEN QUIZ
========================================= */

window.openFinalQuiz = function () {

    const course = window.courseLearning.getCourse();

    const courseId = course.id;

    if (!quizQuestions[courseId]) {
        alert("Quiz questions are not available for this course.");
        return;
    }

    const done = window.courseLearning.getProgress().completedLessons;
    const unfinished = course.chapters.flatMap(ch => ch.lessons)
        .some(lesson => !done.includes(lesson.id));
    if (unfinished) {
        alert("Complete all lessons to unlock the final quiz.");
        return;
    }

    currentQuestions = [...quizQuestions[courseId]]
        .sort(() => Math.random() - 0.5);
    currentQuestionIndex = 0;
    userAnswers = [];

    createQuizWindow();
    renderQuizQuestion();

};


/* =========================================
   CREATE QUIZ WINDOW
========================================= */

function createQuizWindow() {

    const existing =
        document.getElementById("final-quiz-overlay");

    if (existing) {
        existing.remove();
    }

    quizContainer = document.createElement("div");

    quizContainer.id = "final-quiz-overlay";

    quizContainer.innerHTML = `

        <div id="final-quiz-box">

            <div class="quiz-top">

                <h2>Final Course Quiz</h2>

                <button class="quiz-close"
                        id="close-final-quiz"
                        aria-label="Close quiz">
                    &times;
                </button>

            </div>

            <div id="quiz-content"></div>

        </div>

    `;

    document.body.appendChild(quizContainer);

    document.getElementById("close-final-quiz")
        .addEventListener("click", closeQuiz);

}


/* =========================================
   RENDER QUESTION
========================================= */

function renderQuizQuestion() {

    const question =
        currentQuestions[currentQuestionIndex];

    const progress =
        ((currentQuestionIndex + 1) / currentQuestions.length) * 100;

    const content =
        document.getElementById("quiz-content");

    content.innerHTML = `

        <p style="color:#64748B; font-size:13px; margin-bottom:12px;">
            Question ${currentQuestionIndex + 1}
            of ${currentQuestions.length}
        </p>

        <div class="quiz-progress">
            <div class="quiz-progress-fill"
                 style="width:${progress}%">
            </div>
        </div>

        <div class="quiz-question">
            ${question.question}
        </div>

        <div id="quiz-options">

            ${question.options.map((option, index) => `

                <button
                    type="button"
                    class="quiz-option"
                    data-option="${index}">

                    ${String.fromCharCode(65 + index)}.
                    ${option}

                </button>

            `).join("")}

        </div>

        <button
            type="button"
            class="quiz-next"
            id="quiz-next-button"
            disabled>

            ${currentQuestionIndex === currentQuestions.length - 1
                ? "Submit Quiz"
                : "Next Question"}

        </button>

    `;

    let selectedAnswer = null;

    document.querySelectorAll(".quiz-option")
        .forEach(button => {

            button.addEventListener("click", function () {

                selectedAnswer =
                    Number(this.dataset.option);

                document.querySelectorAll(".quiz-option")
                    .forEach(option => {
                        option.classList.remove("selected");
                    });

                this.classList.add("selected");

                document.getElementById("quiz-next-button")
                    .disabled = false;

            });

        });


    document.getElementById("quiz-next-button")
        .addEventListener("click", function () {

            if (selectedAnswer === null) return;

            userAnswers[currentQuestionIndex] =
                selectedAnswer;

            currentQuestionIndex++;

            if (currentQuestionIndex < currentQuestions.length) {

                renderQuizQuestion();

            } else {

                calculateQuizResult();

            }

        });

}


/* =========================================
   CALCULATE RESULT
========================================= */

function calculateQuizResult() {

    let score = 0;

    currentQuestions.forEach((question, index) => {

        if (userAnswers[index] === question.answer) {
            score++;
        }

    });

    const percentage =
        Math.round((score / currentQuestions.length) * 100);

    const passed = percentage >= 60;

    showQuizResult(score, percentage, passed);

    // Notify main.js about the quiz result.

    window.dispatchEvent(
        new CustomEvent("quizCompleted", {
            detail: {
                passed: passed,
                score: score
            }
        })
    );

}


/* =========================================
   SHOW RESULT
========================================= */

function showQuizResult(score, percentage, passed) {

    const content =
        document.getElementById("quiz-content");

    content.innerHTML = `

        <div class="quiz-result">

            <h2>
                ${passed ? "Quiz Passed!" : "Quiz Not Passed"}
            </h2>

            <p>
                You scored ${score} out of ${currentQuestions.length}.
            </p>

            <h2>
                ${percentage}%
            </h2>

            <p>
                ${passed
                    ? "You have successfully passed the final quiz."
                    : "You need at least 60% to pass. Try again."}
            </p>

            ${passed ? `<ol class="quiz-review">${currentQuestions.map(item =>
                `<li>${item.question}<br><strong>${item.options[item.answer]}</strong></li>`
            ).join("")}</ol>` : ""}

            <button id="quiz-result-button">
                ${passed ? "Close Quiz" : "Try Again"}
            </button>

        </div>

    `;

    document.getElementById("quiz-result-button")
        .addEventListener("click", function () {

            if (passed) {
                closeQuiz();
            } else {
                currentQuestionIndex = 0;
                userAnswers = [];
                renderQuizQuestion();
            }

        });

}


/* =========================================
   CLOSE QUIZ
========================================= */

function closeQuiz() {

    if (quizContainer) {
        quizContainer.remove();
        quizContainer = null;
    }

}

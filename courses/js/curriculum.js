
/* =========================================
   COURSE CURRICULUM
========================================= */


/* =========================================
   1. GET CURRICULUM ELEMENT
========================================= */

const curriculumContainer =
    document.getElementById("curriculum-sidebar");

const curriculumCourse = window.courseLearning.getCourse();

let selectedLessonId = null;
let lastShownLessonId = null;
const openChapters = new Set();


/* =========================================
   3. RENDER CURRICULUM
========================================= */

function renderCurriculum() {

    const progress =
        window.courseLearning.getProgress();

    const chapters = curriculumCourse.chapters;

    let curriculumHTML = `

        <div class="curriculum-header">

            <h2>Course Curriculum</h2>

            <p>
                ${chapters.length} Chapters ·
                ${chapters.reduce(
                    (total, chapter) =>
                        total + chapter.lessons.length,
                    0
                )} Lessons
            </p>

        </div>

    `;


    /* Create chapters */

    chapters.forEach((chapter, chapterIndex) => {

        const completedInChapter =
            chapter.lessons.filter(lesson =>
                progress.completedLessons.includes(lesson.id)
            ).length;

        if (selectedLessonId !== lastShownLessonId &&
            chapter.lessons.some(lesson => lesson.id === selectedLessonId)) {
            openChapters.add(chapter.id);
        }

        const isOpen = openChapters.has(chapter.id);

        curriculumHTML += `

            <div class="curriculum-chapter ${isOpen ? "open" : ""}"
                 data-chapter-id="${escapeHTML(chapter.id)}">

                <button
                    class="chapter-header"
                    type="button"
                    aria-expanded="${isOpen}">

                    <span class="chapter-title">
                        ${chapterIndex + 1}. 
                        ${escapeHTML(chapter.title)}
                    </span>

                    <span class="chapter-meta">
                        ${completedInChapter}/${chapter.lessons.length}
                    </span>

                    <span class="chapter-arrow">
                        &#9662;
                    </span>

                </button>


                <div class="chapter-lessons">

        `;


        /* Create lessons */

        chapter.lessons.forEach((lesson, lessonIndex) => {

            const isCompleted =
                progress.completedLessons.includes(lesson.id);

            const isActive =
                lesson.id === selectedLessonId;

            curriculumHTML += `

                <button
                    type="button"
                    class="curriculum-lesson
                    ${isActive ? "active" : ""}
                    ${isCompleted ? "completed" : ""}"

                    data-lesson-id="${escapeHTML(lesson.id)}"
                    ${window.courseLearning.isLessonUnlocked(lesson.id) ? "" : "disabled"}>

                    <span class="lesson-status">
                        ${isCompleted ? "&#10003;" : lessonIndex + 1}
                    </span>

                    <span class="lesson-information">

                        <span class="lesson-name">
                            ${escapeHTML(lesson.title)}
                        </span>

                        <span class="lesson-duration">
                            ${escapeHTML(lesson.duration)}
                        </span>

                    </span>

                </button>

            `;

        });


        curriculumHTML += `

                </div>

            </div>

        `;

    });


    /* Final quiz */

    const quizPassed = progress.quizPassed === true;
    const quizScore = progress.quizScore;

    curriculumHTML += `

        <div class="curriculum-quiz ${quizPassed ? "completed" : ""}">

            <div class="quiz-heading">

                <div class="quiz-icon">
                    ${quizPassed ? "&#10003;" : "&#9998;"}
                </div>

                <span class="quiz-title">
                    Final Course Quiz
                </span>

                ${quizPassed
                    ? '<span class="quiz-status completed">Completed</span>'
                    : ""}

            </div>

            <p class="quiz-description">
                ${quizPassed
                    ? `Passed with ${escapeHTML(String(quizScore ?? 0))} correct answers`
                    : "Test your knowledge of all five chapters."}
            </p>

            <button
                type="button"
                class="quiz-button"
                id="open-final-quiz">

                ${quizPassed ? "Quiz Completed" : "Start Final Quiz"}

            </button>

        </div>

    `;


    lastShownLessonId = selectedLessonId;
    const scrollPosition = curriculumContainer.scrollTop;
    curriculumContainer.innerHTML = curriculumHTML;
    curriculumContainer.scrollTop = scrollPosition;

    const finalButton = document.getElementById("open-final-quiz");
    const remaining = chapters.flatMap(ch => ch.lessons)
        .filter(l => !progress.completedLessons.includes(l.id)).length;
    if (remaining > 0) {
        finalButton.disabled = true;
        finalButton.textContent = `Complete ${remaining} more to unlock`;
    }
    else if (quizPassed) {
        finalButton.disabled = true;
    }

    attachCurriculumEvents();

}


/* =========================================
   4. ATTACH CHAPTER AND LESSON EVENTS
========================================= */

function attachCurriculumEvents() {

    /* Expand and collapse chapters */

    document.querySelectorAll(".chapter-header").forEach(button => {

        button.addEventListener("click", function () {

            const chapter =
                this.closest(".curriculum-chapter");

            const willOpen =
                !chapter.classList.contains("open");

            chapter.classList.toggle("open", willOpen);

            openChapters[willOpen ? "add" : "delete"](chapter.dataset.chapterId);

            this.setAttribute(
                "aria-expanded",
                String(willOpen)
            );

        });

    });


    /* Select a lesson */

    document.querySelectorAll(".curriculum-lesson").forEach(button => {

        button.addEventListener("click", function () {

            const lessonId =
                this.dataset.lessonId;

            selectCurriculumLesson(lessonId);

        });

    });


    /* Open final quiz */

    const quizButton =
        document.getElementById("open-final-quiz");

    quizButton.addEventListener("click", function () {

        if (typeof window.openFinalQuiz === "function") {

            window.openFinalQuiz();

        } else {

            alert("The final quiz will be available after quiz integration.");

        }

    });

}


/* =========================================
   5. SELECT LESSON
========================================= */

function selectCurriculumLesson(lessonId) {

    selectedLessonId = lessonId;

    // Send selected lesson to main.js.

    window.dispatchEvent(
        new CustomEvent("lessonSelected", {
            detail: {
                lessonId: lessonId
            }
        })
    );

    // Render selected lesson highlight.

    renderCurriculum();

}


/* =========================================
   6. RECEIVE CURRENT LESSON
   FROM MAIN.JS
========================================= */

window.addEventListener("currentLessonChanged", function (event) {

    selectedLessonId = event.detail.lessonId;

    renderCurriculum();

});


/* =========================================
   7. RECEIVE COMPLETION UPDATE
========================================= */

window.addEventListener("lessonCompletionChanged", function () {

    renderCurriculum();

});

window.addEventListener("quizCompleted", function () {

    renderCurriculum();

});


/* =========================================
   8. INITIALIZE CURRICULUM
========================================= */

// Select first lesson initially.

const firstChapter =
    curriculumCourse.chapters[0];

if (firstChapter && firstChapter.lessons.length > 0) {

    selectedLessonId =
        window.courseLearning.getCurrentLessonId();

}

renderCurriculum();

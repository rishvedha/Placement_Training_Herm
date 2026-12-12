
/* =========================================
   COURSE LEARNING PAGE
   Main JavaScript
========================================= */


/* =========================================
   1. GET SELECTED COURSE
========================================= */

const STUDENT_NAME = "Donald Trump";

const params = new URLSearchParams(window.location.search);

const selectedCourseId = (
    params.get("course") || "python"
).toLowerCase();

const videoUrlOverride = params.get("video") || "";

const currentCourse = courseData[selectedCourseId];

const lessonArea = document.getElementById("lesson-area");
const videoContainer = document.getElementById("video-container");
const lessonDetails = document.getElementById("lesson-details");
const lessonNavigation = document.getElementById("lesson-navigation");
const curriculumSidebar = document.getElementById("curriculum-sidebar");

const certificateSection =
    document.getElementById("certificate-section");


/* =========================================
   2. HANDLE INVALID COURSE
========================================= */

if (!currentCourse) {

    document.getElementById("course-header").innerHTML = `
        <h2>Course Not Found</h2>
        <p>Please return to the dashboard and select a valid course.</p>
        <a href="index.html?course=python">Go to Python course</a>
    `;

    lessonArea.style.display = "none";
    curriculumSidebar.style.display = "none";

    throw new Error("Invalid course selected.");

}


/* =========================================
   3. COURSE VARIABLES
========================================= */

const allLessons = currentCourse.chapters.flatMap(
    chapter => chapter.lessons
);

const totalLessons = allLessons.length;

let currentLessonIndex = 0;
let currentLesson = null;
let activeTab = "overview";

const storageKey = `courseProgress_${currentCourse.id}`;


/* =========================================
   4. LOAD SAVED PROGRESS
========================================= */

function getSavedProgress() {

    try {

        const savedData = localStorage.getItem(storageKey);
        const parsedData = savedData ? JSON.parse(savedData) : null;

        if (!parsedData) {
            return {
                completedLessons: [],
                quizPassed: false,
                quizScore: null,
                completionDate: null
            };
        }

        const validQuizScore = Number.isInteger(parsedData.quizScore)
            ? parsedData.quizScore
            : null;

        const quizPassed =
            parsedData.quizPassed === true &&
            validQuizScore !== null &&
            validQuizScore >= 3;

        return {
            completedLessons: Array.isArray(parsedData.completedLessons)
                ? parsedData.completedLessons
                : [],
            quizPassed,
            quizScore: quizPassed ? validQuizScore : null,
            completionDate: quizPassed
                ? (parsedData.completionDate || null)
                : null
        };

    } catch (error) {

        console.error("Unable to load progress:", error);

        return {
            completedLessons: [],
            quizPassed: false,
            quizScore: null,
            completionDate: null
        };

    }

}

let progressData = getSavedProgress();


/* =========================================
   5. SAVE PROGRESS
========================================= */

function saveProgress() {

    try {

        localStorage.setItem(
            storageKey,
            JSON.stringify(progressData)
        );

    } catch (error) {

        console.error("Unable to save progress:", error);

    }

}


/* =========================================
   6. UPDATE COURSE HEADER
========================================= */

function updateCourseHeader() {

    document.getElementById("course-title").textContent =
        currentCourse.title;

    document.getElementById("course-description").textContent =
        currentCourse.description;

    document.getElementById("course-level").textContent =
        currentCourse.level;

    document.getElementById("chapter-count").textContent =
        `${currentCourse.chapters.length} Chapters`;

    document.getElementById("lesson-count").textContent =
        `${totalLessons} Lessons`;

    document.getElementById("quiz-count").textContent =
        "1 Quiz";

    updateProgress();

}


/* =========================================
   7. UPDATE PROGRESS BAR
========================================= */

function updateProgress() {

    const completedCount =
        progressData.completedLessons.length;

    const totalRequirements = totalLessons + 1;

    const completedRequirements =
        completedCount + (progressData.quizPassed ? 1 : 0);

    const percentage = Math.round(
        (completedRequirements / totalRequirements) * 100
    );

    document.getElementById("progress-percentage").textContent =
        `${percentage}%`;

    document.getElementById("progress-fill").style.width =
        `${percentage}%`;

    document.getElementById("completed-count").textContent =
        `${completedCount} of ${totalLessons} lessons completed`;

    checkCertificateEligibility();

}


/* =========================================
   8. FIND LESSON INDEX
========================================= */

function findLessonIndex(lessonId) {

    return allLessons.findIndex(
        lesson => lesson.id === lessonId
    );

}


/* =========================================
   9. LOAD LESSON
========================================= */

function isLessonUnlocked(index) {
    return allLessons.slice(0, index).every(
        lesson => progressData.completedLessons.includes(lesson.id)
    );
}

function loadLesson(lessonId) {

    const lessonIndex = findLessonIndex(lessonId);

    if (lessonIndex === -1) {

        console.error("Lesson not found:", lessonId);
        return;

    }

    if (!isLessonUnlocked(lessonIndex)) return;

    currentLessonIndex = lessonIndex;
    currentLesson = allLessons[currentLessonIndex];

    activeTab = "overview";

    progressData.lastLessonId = currentLesson.id;
    saveProgress();

    renderVideo();
    renderLessonDetails();
    renderLessonNavigation();

    window.dispatchEvent(
        new CustomEvent("currentLessonChanged", {
            detail: {
                lessonId: currentLesson.id,
                courseId: currentCourse.id
            }
        })
    );

}


/* =========================================
   10. CONVERT YOUTUBE URL TO EMBED URL
========================================= */

function getYouTubeEmbedUrl(url) {

    if (!url) return "";

    try {

        const parsedUrl = new URL(url);
        const hostname = parsedUrl.hostname.toLowerCase();

        let videoId = "";

        // Short YouTube URL
        if (
            hostname === "youtu.be" ||
            hostname === "www.youtu.be"
        ) {

            videoId = parsedUrl.pathname.split("/")[1] || "";

        }

        // Standard YouTube URL
        else if (
            hostname === "youtube.com" ||
            hostname.endsWith(".youtube.com")
        ) {

            videoId =
                parsedUrl.searchParams.get("v") || "";

            // Embedded YouTube URL
            if (!videoId && parsedUrl.pathname.startsWith("/embed/")) {

                videoId =
                    parsedUrl.pathname.split("/")[2] || "";

            }

            // YouTube Shorts URL
            if (!videoId && parsedUrl.pathname.startsWith("/shorts/")) {

                videoId =
                    parsedUrl.pathname.split("/")[2] || "";

            }

            // YouTube Live URL
            if (!videoId && parsedUrl.pathname.startsWith("/live/")) {

                videoId =
                    parsedUrl.pathname.split("/")[2] || "";

            }

        }

        if (!videoId) return "";

        // Basic validation of the YouTube video ID
        if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
            return "";
        }

        return `https://www.youtube-nocookie.com/embed/${videoId}`;

    } catch (error) {

        console.error("Invalid video URL:", error);
        return "";

    }

}


/* =========================================
   11A. CONVERT VIMEO URL TO EMBED URL
========================================= */

function getVimeoEmbedUrl(url) {

    if (!url) return "";

    try {

        const parsedUrl = new URL(url);
        const hostname = parsedUrl.hostname.toLowerCase();

        if (
            hostname !== "vimeo.com" &&
            hostname !== "www.vimeo.com" &&
            hostname !== "player.vimeo.com"
        ) {
            return "";
        }

        if (parsedUrl.pathname.startsWith("/video/")) {
            const videoId = parsedUrl.pathname.split("/")[2];
            return /^[0-9]+$/.test(videoId)
                ? `https://player.vimeo.com/video/${videoId}`
                : "";
        }

        const videoId = parsedUrl.pathname.split("/").filter(Boolean)[0];

        return /^[0-9]+$/.test(videoId)
            ? `https://player.vimeo.com/video/${videoId}`
            : "";

    } catch (error) {

        console.error("Invalid Vimeo URL:", error);
        return "";

    }

}


/* =========================================
   11. RENDER VIDEO PLAYER
========================================= */

function renderVideo() {

    const videoUrl = videoUrlOverride || currentLesson.video || "";

    // YouTube video
    if (
        videoUrl.includes("youtube.com") ||
        videoUrl.includes("youtu.be")
    ) {

        const embedUrl = getYouTubeEmbedUrl(videoUrl);

        if (!embedUrl) {
            videoContainer.innerHTML = `
                <div class="video-placeholder">
                    <h2>${escapeHTML(currentLesson.title)}</h2>
                    <p>Invalid YouTube video URL.</p>
                </div>
            `;
            return;
        }

        videoContainer.innerHTML = `
            <div class="youtube-video-wrapper">
                <iframe
                    src="${embedUrl}"
                    title="${escapeHTML(currentLesson.title)}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share">
                </iframe>
            </div>
        `;

    }

    // Vimeo video
    else if (videoUrl.includes("vimeo.com")) {

        const embedUrl = getVimeoEmbedUrl(videoUrl);

        if (!embedUrl) {
            videoContainer.innerHTML = `
                <div class="video-placeholder">
                    <h2>${escapeHTML(currentLesson.title)}</h2>
                    <p>Invalid Vimeo video URL.</p>
                </div>
            `;
            return;
        }

        videoContainer.innerHTML = `
            <div class="youtube-video-wrapper">
                <iframe
                    src="${embedUrl}"
                    title="${escapeHTML(currentLesson.title)}"
                    allow="autoplay; fullscreen; picture-in-picture">
                </iframe>
            </div>
        `;

    }

    // Local MP4 video
    else if (videoUrl) {

        videoContainer.innerHTML = `
            <div class="youtube-video-wrapper">
                <video controls preload="metadata">
                    <source
                        src="${escapeHTML(videoUrl)}"
                        type="video/mp4">
                    Your browser does not support video playback.
                </video>
            </div>
        `;

    }

    // No video available
    else {

        videoContainer.innerHTML = `
            <div class="video-placeholder">
                <h2>${escapeHTML(currentLesson.title)}</h2>
                <p>Lesson video will be available here.</p>
            </div>
        `;

    }

}

/* =========================================
   12. ESCAPE HTML
========================================= */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];

    });

}


/* =========================================
   13. RENDER LESSON DETAILS
========================================= */

function renderLessonDetails() {

    const isCompleted =
        progressData.completedLessons.includes(currentLesson.id);

    lessonDetails.innerHTML = `

        <h2 class="lesson-title">
            ${escapeHTML(currentLesson.title)}
        </h2>

        <div class="lesson-meta">
            <span>Lesson ${currentLessonIndex + 1} of ${totalLessons}</span>
            <span>${escapeHTML(currentLesson.duration)}</span>
            <span>${isCompleted ? "Completed" : "Not completed"}</span>
        </div>

        <div class="lesson-tabs">

            <button
                class="lesson-tab ${activeTab === "overview" ? "active" : ""}"
                data-tab="overview">
                Overview
            </button>

            <button
                class="lesson-tab ${activeTab === "notes" ? "active" : ""}"
                data-tab="notes">
                Notes
            </button>

            <button
                class="lesson-tab ${activeTab === "resources" ? "active" : ""}"
                data-tab="resources">
                Resources
            </button>

        </div>

        <div class="lesson-content" id="lesson-tab-content">
            ${getTabContent()}
        </div>

        <div class="lesson-completion">

            <button
                id="mark-complete-btn"
                class="lesson-nav-btn"
                ${isCompleted ? "disabled" : ""}>

                ${isCompleted ? "Lesson Completed" : "Mark as Completed"}

            </button>

        </div>

    `;


    document.querySelectorAll(".lesson-tab").forEach(button => {

        button.addEventListener("click", function () {

            activeTab = this.dataset.tab;

            renderLessonDetails();

        });

    });


    document.getElementById("mark-complete-btn")
        .addEventListener("click", markLessonCompleted);

}


/* =========================================
   14. GET TAB CONTENT
========================================= */

function getTabContent() {

    if (activeTab === "overview") {

        return `
            ${currentLesson.explanation}

            <h3>Code Example</h3>

            <div class="code-example">
                <pre>${escapeHTML(currentLesson.code)}</pre>
            </div>
        `;

    }


    if (activeTab === "notes") {

        return `
            <div class="notes-content">
                <h2>Lesson Notes</h2>

                <ul>
                    ${currentLesson.notes.map(note => `
                        <li>${escapeHTML(note)}</li>
                    `).join("")}
                </ul>
            </div>
        `;

    }


    if (activeTab === "resources") {

        return `
            <div class="resources-content">
                <h2>Learning Resources</h2>

                ${currentLesson.resources.map(resource => `
                    <p>
                        <a
                            href="${escapeHTML(resource.url)}"
                            target="_blank"
                            rel="noopener noreferrer">
                            ${escapeHTML(resource.title)}
                        </a>
                    </p>
                `).join("")}
            </div>
        `;

    }

    return "";

}


/* =========================================
   15. MARK LESSON COMPLETED
========================================= */

function markLessonCompleted() {

    if (!progressData.completedLessons.includes(currentLesson.id)) {

        progressData.completedLessons.push(currentLesson.id);

        saveProgress();

        updateProgress();

        renderLessonDetails();
        renderLessonNavigation();

        window.dispatchEvent(
            new CustomEvent("lessonCompletionChanged", {
                detail: {
                    lessonId: currentLesson.id,
                    completed: true
                }
            })
        );

    }

}


/* =========================================
   16. PREVIOUS AND NEXT NAVIGATION
========================================= */

function renderLessonNavigation() {

    const isFirstLesson = currentLessonIndex === 0;

    const isLastLesson =
        currentLessonIndex === totalLessons - 1;

    lessonNavigation.innerHTML = `

        <button
            id="previous-lesson"
            class="lesson-nav-btn"
            ${isFirstLesson ? "disabled" : ""}>
            &larr; Previous Lesson
        </button>

        <button
            id="next-lesson"
            class="lesson-nav-btn next"
            ${isLessonUnlocked(currentLessonIndex + 1) ? "" : "disabled"}>
            ${isLastLesson ? "Take final quiz" : "Next Lesson &rarr;"}
        </button>

    `;


    document.getElementById("previous-lesson")
        .addEventListener("click", function () {

            if (currentLessonIndex > 0) {

                loadLesson(
                    allLessons[currentLessonIndex - 1].id
                );

            }

        });


    document.getElementById("next-lesson")
        .addEventListener("click", function () {

            if (currentLessonIndex === totalLessons - 1) {

                window.openFinalQuiz();

            } else {

                loadLesson(
                    allLessons[currentLessonIndex + 1].id
                );

            }

        });

}


/* =========================================
   17. RECEIVE LESSON SELECTION
========================================= */

window.addEventListener("lessonSelected", function (event) {

    const lessonId = event.detail?.lessonId;

    if (lessonId) {
        loadLesson(lessonId);
    }

});


/* =========================================
   18. RECEIVE QUIZ COMPLETION
========================================= */

window.addEventListener("quizCompleted", function (event) {

    const result = event.detail || {};

    if (result.passed === true) {

        progressData.quizPassed = true;

        progressData.quizScore =
            result.score ?? null;

        saveProgress();

        updateProgress();

    }

});


/* =========================================
   19. CHECK CERTIFICATE ELIGIBILITY
========================================= */

function checkCertificateEligibility() {

    const allLessonsCompleted = allLessons.every(lesson =>
        progressData.completedLessons.includes(lesson.id)
    );

    const quizPassed =
        progressData.quizPassed === true &&
        Number.isInteger(progressData.quizScore) &&
        progressData.quizScore >= 3;

    if (allLessonsCompleted === true && quizPassed === true) {

        if (!progressData.completionDate) {

            progressData.completionDate =
                new Date().toISOString();

            saveProgress();

        }

        certificateSection.hidden = false;

        renderCertificateDetails();

    } else {

        certificateSection.hidden = true;

    }

}


/* =========================================
   20. RENDER CERTIFICATE DETAILS
========================================= */

function renderCertificateDetails() {

    const completionDate = new Date(
        progressData.completionDate
    ).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    certificateSection.innerHTML = `

        <div class="certificate-content">

            <p style="color:#2563EB; font-weight:600;">
                CERTIFICATE OF COMPLETION
            </p>

            <h2>Course Completed!</h2>

            <p>This certificate is presented to</p>

            <h2>${STUDENT_NAME}</h2>

            <p>for successfully completing</p>

            <h2>${escapeHTML(currentCourse.title)}</h2>

            <p>
                Completion Date: ${completionDate}
            </p>

            <button id="download-certificate">
                Download Certificate PDF
            </button>

        </div>

    `;

    document.getElementById("download-certificate")
        .addEventListener("click", downloadCertificatePDF);

}


/* =========================================
   21. DOWNLOAD CERTIFICATE PDF
========================================= */

function downloadCertificatePDF() {

    const allLessonsCompleted = allLessons.every(lesson =>
        progressData.completedLessons.includes(lesson.id)
    );

    if (
        allLessonsCompleted !== true ||
        progressData.quizPassed !== true ||
        !Number.isInteger(progressData.quizScore) ||
        progressData.quizScore < 3
    ) {
        alert("Complete every lesson and pass the final quiz to download the certificate.");
        certificateSection.hidden = true;
        return;
    }

    if (!window.jspdf) {

        alert(
            "PDF library could not be loaded. Check your internet connection."
        );

        return;

    }

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4"
    });

    const completionDate = new Date(
        progressData.completionDate
    ).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });


    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, 297, 210, "F");

    doc.setDrawColor(37, 99, 235);
    doc.setLineWidth(2);
    doc.rect(8, 8, 281, 194);

    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.6);
    doc.rect(13, 13, 271, 184);

    doc.setTextColor(24, 49, 83);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(28);

    doc.text(
        "CERTIFICATE OF COMPLETION",
        148.5,
        48,
        { align: "center" }
    );

    doc.setFont("helvetica", "normal");
    doc.setFontSize(14);
    doc.setTextColor(100, 116, 139);

    doc.text(
        "This certificate is proudly presented to",
        148.5,
        75,
        { align: "center" }
    );

    doc.setFont("helvetica", "bold");
    doc.setFontSize(30);
    doc.setTextColor(37, 99, 235);

    doc.text(
        STUDENT_NAME,
        148.5,
        100,
        { align: "center" }
    );

    doc.setFont("helvetica", "normal");
    doc.setFontSize(14);
    doc.setTextColor(71, 85, 105);

    doc.text(
        "for successfully completing the course",
        148.5,
        120,
        { align: "center" }
    );

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(24, 49, 83);

    const courseTitleLines = doc.splitTextToSize(
        currentCourse.title,
        230
    );

    doc.text(
        courseTitleLines,
        148.5,
        140,
        { align: "center" }
    );

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.setTextColor(100, 116, 139);

    doc.text(
        "Completion Date: " + completionDate,
        148.5,
        170,
        { align: "center" }
    );

    doc.save(
        currentCourse.id + "-certificate.pdf"
    );

}


/* =========================================
   22. DASHBOARD LINK
========================================= */

// Link back to the home dashboard.

document
    .getElementById("dashboard-link")
    .addEventListener("click", function (event) {

        // The anchor uses ../home/home.html.

    });


/* =========================================
   23. EXPOSE FUNCTIONS TO OTHER FILES
========================================= */

window.courseLearning = {

    loadLesson,

    isLessonUnlocked: id => isLessonUnlocked(findLessonIndex(id)),

    getCurrentLessonId: () => currentLesson.id,

    markLessonCompleted,

    updateProgress,

    getProgress: () => ({
        ...progressData,
        completedLessons: [...progressData.completedLessons]
    }),

    getCourse: () => currentCourse

};


/* =========================================
   24. INITIALIZE COURSE PAGE
========================================= */

function initializeCoursePage() {

    certificateSection.hidden = true;

    updateCourseHeader();

    if (allLessons.length > 0) {

        loadLesson(
            findLessonIndex(progressData.lastLessonId) >= 0 &&
            isLessonUnlocked(findLessonIndex(progressData.lastLessonId))
                ? progressData.lastLessonId
                : (allLessons.find(l => !progressData.completedLessons.includes(l.id)) || allLessons[0]).id
        );

    }

}

initializeCoursePage();

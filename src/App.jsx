import { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { jsPDF } from "jspdf";
import { courseData } from "./course-data";

const studentName = "Donald Trump";
const quizQuestions = [
  { question: "Which keyword defines a function in Python?", options: ["function", "def", "fun", "define"], answer: 1 },
  { question: "Which data type stores True or False?", options: ["int", "str", "bool", "float"], answer: 2 },
  { question: "Which symbol starts a comment in Python?", options: ["//", "#", "/*", "--"], answer: 1 },
  { question: "Which collection stores key-value pairs?", options: ["List", "Tuple", "Dictionary", "Set"], answer: 2 },
  { question: "Which loop iterates over a sequence?", options: ["for", "switch", "case", "goto"], answer: 0 },
];

function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function submit(event) {
    event.preventDefault();
    if (mode === "signup" && password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    navigate("/home");
  }

  return (
    <main className="login-container">
      <section className="welcome-section">
        <div className="logo"><div className="logo-icon">H</div><div><h2>Herm</h2><p>Learning Platform</p></div></div>
        <div className="welcome-content">
          <h1>Upgrade Your Skills with <span>Herm</span></h1>
          <p className="description">Learn from industry experts, develop new skills and take the next step towards your dream career.</p>
          {["Expert-Led Courses", "Learn at Your Own Pace", "Track Your Progress"].map((item, index) => (
            <div className="benefit" key={item}><span>{["▶", "✦", "▥"][index]}</span><p>{item}</p></div>
          ))}
        </div>
        <p className="footer-text">Learn. Grow. Achieve.</p>
      </section>

      <section className="form-section">
        <div className="auth-card">
          <div className="tabs">
            <button type="button" className={`tab ${mode === "login" ? "active" : ""}`} onClick={() => setMode("login")}>Sign In</button>
            <button type="button" className={`tab ${mode === "signup" ? "active" : ""}`} onClick={() => setMode("signup")}>Sign Up</button>
          </div>
          <form className="auth-form" onSubmit={submit}>
            {mode === "signup" && <><label>Full Name</label><input defaultValue="Donald Trump" required /></>}
            <h2>{mode === "login" ? "Welcome Back!" : "Create Your Account"}</h2>
            <p className="subtitle">{mode === "login" ? "Sign in to continue your learning journey." : "Join Herm and start learning today!"}</p>
            <label>Email Address</label>
            <input type="email" defaultValue="donaldtrump@gmail.com" required />
            <label>Password</label>
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder={mode === "login" ? "Enter your password" : "Create a password"} minLength={mode === "signup" ? 6 : undefined} required />
            {mode === "signup" && <><label>Confirm Password</label><input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Confirm your password" required /></>}
            {mode === "login" && <div className="form-options"><label className="remember"><input type="checkbox" />Remember me</label><a href="#" onClick={(event) => { event.preventDefault(); alert("Forgot password feature will be available soon!"); }}>Forgot password?</a></div>}
            <button type="submit" className="primary-btn">{mode === "login" ? "Sign In" : "Create Account"}</button>
          </form>
        </div>
      </section>
    </main>
  );
}

function HomePage() {
  const [profileOpen, setProfileOpen] = useState(false);
  const courses = [
    ["thumb-1", "💻", "In Progress", "badge-progress", "Web Development Bootcamp", "Angela Yu", "65%"],
    ["thumb-2", "🐍", "Completed", "badge-done", "Python for Beginners", "Jose Portilla", "100%"],
    ["thumb-3", "🎨", "In Progress", "badge-progress", "UI/UX Design Fundamentals", "Google", "30%"],
    ["thumb-4", "📊", "Completed", "badge-done", "Data Analytics Basics", "IBM", "100%"],
    ["thumb-5", "🤖", "In Progress", "badge-progress", "Intro to Machine Learning", "Andrew Ng", "12%"],
    ["thumb-6", "☁", "Not Started", "badge-new", "Cloud Computing Essentials", "AWS", "0%"],
  ];
  return (
    <div className="home-page">
      <header className="navbar">
        <Link to="/home" className="logo">Edu<span>Kera</span></Link>
        <div className="search-bar"><span>🔍</span><input placeholder="Search for courses, skills, instructors..." /></div>
        <div className="profile">
          <button className="profile-btn" onClick={() => setProfileOpen((open) => !open)}>D</button>
          {profileOpen && <div className="profile-menu show"><p className="profile-name">{studentName}</p><p className="profile-email">donaldtrump@gmail.com</p><hr /><a href="#">My Profile</a><a href="#">My Courses</a><a href="#">Settings</a><hr /><Link to="/" className="logout">Logout</Link></div>}
        </div>
      </header>
      <main className="home-container">
        <h1 className="page-title">Welcome back, Donald 👋</h1><p className="page-sub">Pick up right where you left off.</p>
        <section className="stats">{[["3", "Courses in Progress"], ["2", "Completed"], ["48h", "Hours Learned"], ["2", "Certificates"]].map(([value, label]) => <div className="stat-card" key={label}><p className="value">{value}</p><p className="label">{label}</p></div>)}</section>
        <section><h2 className="section-title">My Courses</h2><div className="course-grid">
          {courses.map(([thumb, icon, status, badge, title, author, progress]) => (
            <Link className="course-card" to={title === "Python for Beginners" ? "/courses/python" : "#"} key={title}>
              <div className={`course-thumb ${thumb}`}>{icon}</div><div className="course-body"><span className={`badge ${badge}`}>{status}</span><h3 className="course-title">{title}</h3><p className="course-by">by {author}</p><div className="progress-track"><div className="progress-fill" style={{ width: `${progress}` }} /></div><p className="progress-text">{progress} complete</p></div>
            </Link>
          ))}
        </div></section>
      </main>
    </div>
  );
}

function getProgress(courseId) {
  try { return JSON.parse(localStorage.getItem(`courseProgress_${courseId}`)) || { completedLessons: [], quizPassed: false, quizScore: null, completionDate: null }; }
  catch { return { completedLessons: [], quizPassed: false, quizScore: null, completionDate: null }; }
}

function CoursePage() {
  const { courseId = "python" } = useParams();
  const course = courseData[courseId];
  const [progress, setProgress] = useState(() => getProgress(courseId));
  const allLessons = course?.chapters.flatMap((chapter) => chapter.lessons) || [];
  const [lessonId, setLessonId] = useState(progress.lastLessonId || allLessons[0]?.id);
  const [tab, setTab] = useState("overview");
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    localStorage.setItem(`courseProgress_${courseId}`, JSON.stringify(progress));
  }, [courseId, progress]);

  if (!course) return <Navigate to="/courses/python" replace />;
  const lessonIndex = allLessons.findIndex((item) => item.id === lessonId);
  const lesson = allLessons[lessonIndex];
  const remaining = allLessons.filter((item) => !progress.completedLessons.includes(item.id)).length;
  const unlocked = allLessons.slice(0, lessonIndex).every((item) => progress.completedLessons.includes(item.id));
  const passed = progress.quizPassed && progress.quizScore >= 3;
  const completed = remaining === 0 && passed;

  function markComplete() {
    if (progress.completedLessons.includes(lesson.id)) return;
    setProgress((current) => ({ ...current, completedLessons: [...current.completedLessons, lesson.id], lastLessonId: lesson.id }));
  }

  function loadLesson(id) {
    const index = allLessons.findIndex((item) => item.id === id);
    if (allLessons.slice(0, index).every((item) => progress.completedLessons.includes(item.id))) {
      setLessonId(id); setTab("overview"); setProgress((current) => ({ ...current, lastLessonId: id }));
    }
  }

  function submitQuiz() {
    const nextAnswers = [...answers]; nextAnswers[quizIndex] = selected;
    if (quizIndex < quizQuestions.length - 1) { setAnswers(nextAnswers); setQuizIndex((index) => index + 1); setSelected(null); return; }
    const score = quizQuestions.filter((question, index) => nextAnswers[index] === question.answer).length;
    setProgress((current) => ({ ...current, quizPassed: score >= 3, quizScore: score, completionDate: score >= 3 ? new Date().toISOString() : null }));
  }

  function downloadCertificate() {
    if (!completed) return;
    const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
    doc.setFont("helvetica", "bold"); doc.setFontSize(28); doc.text("CERTIFICATE OF COMPLETION", 148.5, 45, { align: "center" });
    doc.setFontSize(18); doc.text(studentName, 148.5, 90, { align: "center" });
    doc.setFontSize(22); doc.text(course.title, 148.5, 125, { align: "center" });
    doc.save(`${course.id}-certificate.pdf`);
  }

  return (
    <div className="course-page">
      <header id="course-header"><Link to="/home" id="dashboard-link">← Back to Dashboard</Link><section className="course-heading"><h1>{course.title}</h1><p>{course.description}</p><div className="course-info"><span className="level-badge">{course.level}</span><span>{course.chapters.length} Chapters</span><span>{allLessons.length} Lessons</span><span>1 Quiz</span></div></section><section className="progress-section"><div className="progress-heading"><h3>Course Progress</h3><span>{Math.round(((progress.completedLessons.length + (passed ? 1 : 0)) / (allLessons.length + 1)) * 100)}%</span></div><div className="progress-track"><div id="progress-fill" style={{ width: `${Math.round(((progress.completedLessons.length + (passed ? 1 : 0)) / (allLessons.length + 1)) * 100)}%` }} /></div><p>{progress.completedLessons.length} of {allLessons.length} lessons completed</p></section></header>
      <main className="learning-layout">
        <section id="lesson-area">
          <div id="video-container">{lesson.video.includes("vimeo.com") ? <iframe src={lesson.video.replace("vimeo.com/", "player.vimeo.com/video/")} title={lesson.title} allow="autoplay; fullscreen; picture-in-picture" /> : <iframe src={lesson.video} title={lesson.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture" />}</div>
          <div id="lesson-details">
            <h2 className="lesson-title">{lesson.title}</h2><div className="lesson-meta"><span>Lesson {lessonIndex + 1} of {allLessons.length}</span><span>{lesson.duration}</span><span>{progress.completedLessons.includes(lesson.id) ? "Completed" : "Not completed"}</span></div>
            <div className="lesson-tabs">{["overview", "notes", "resources"].map((name) => <button key={name} className={`lesson-tab ${tab === name ? "active" : ""}`} onClick={() => setTab(name)}>{name[0].toUpperCase() + name.slice(1)}</button>)}</div>
            <div className="lesson-content" dangerouslySetInnerHTML={{ __html: tab === "overview" ? lesson.explanation : tab === "notes" ? `<ul>${lesson.notes.map((note) => `<li>${note}</li>`).join("")}</ul>` : lesson.resources.map((resource) => `<p><a href="${resource.url}" target="_blank" rel="noreferrer">${resource.title}</a></p>`).join("") }} />
            {lesson.code && tab === "overview" && <div className="code-example"><pre>{lesson.code}</pre></div>}
            <div className="lesson-completion"><button id="mark-complete-btn" className="lesson-nav-btn" disabled={progress.completedLessons.includes(lesson.id)} onClick={markComplete}>{progress.completedLessons.includes(lesson.id) ? "Lesson Completed" : "Mark as Completed"}</button></div>
          </div>
          <div id="lesson-navigation"><button className="lesson-nav-btn" disabled={lessonIndex === 0} onClick={() => loadLesson(allLessons[lessonIndex - 1].id)}>← Previous Lesson</button><button className="lesson-nav-btn next" disabled={!unlocked || (lessonIndex === allLessons.length - 1 && remaining > 0)} onClick={() => lessonIndex < allLessons.length - 1 ? loadLesson(allLessons[lessonIndex + 1].id) : setQuizOpen(true)}>{lessonIndex === allLessons.length - 1 ? "Take final quiz" : "Next Lesson →"}</button></div>
        </section>
        <aside id="curriculum-sidebar">
          <div className="curriculum-header"><h2>Course Curriculum</h2><p>{course.chapters.length} Chapters · {allLessons.length} Lessons</p></div>
          {course.chapters.map((chapter, chapterIndex) => <div className="curriculum-chapter open" key={chapter.id}><div className="chapter-header"><span className="chapter-title">{chapterIndex + 1}. {chapter.title}</span><span className="chapter-meta">{chapter.lessons.filter((item) => progress.completedLessons.includes(item.id)).length}/{chapter.lessons.length}</span></div><div className="chapter-lessons">{chapter.lessons.map((item, index) => { const itemIndex = allLessons.findIndex((lessonItem) => lessonItem.id === item.id); const itemUnlocked = allLessons.slice(0, itemIndex).every((lessonItem) => progress.completedLessons.includes(lessonItem.id)); return <button type="button" className={`curriculum-lesson ${progress.completedLessons.includes(item.id) ? "completed" : ""}`} disabled={!itemUnlocked} onClick={() => loadLesson(item.id)} key={item.id}><span className="lesson-status">{progress.completedLessons.includes(item.id) ? "✓" : index + 1}</span><span className="lesson-information"><span className="lesson-name">{item.title}</span><span className="lesson-duration">{item.duration}</span></span></button>; })}</div></div>)}
          <div className={`curriculum-quiz ${passed ? "completed" : ""}`}><div className="quiz-heading"><div className="quiz-icon">{passed ? "✓" : "✎"}</div><span className="quiz-title">Final Course Quiz</span>{passed && <span className="quiz-status completed">Completed</span>}</div><p className="quiz-description">{passed ? `Passed with ${progress.quizScore} correct answers` : "Test your knowledge of all five chapters."}</p><button className="quiz-button" disabled={remaining > 0 || passed} onClick={() => setQuizOpen(true)}>{passed ? "Quiz Completed" : remaining > 0 ? `Complete ${remaining} more to unlock` : "Start Final Quiz"}</button></div>
        </aside>
      </main>
      {completed && <section id="certificate-section"><div className="certificate-content"><p>CERTIFICATE OF COMPLETION</p><h2>Course Completed!</h2><p>This certificate is presented to</p><h2>{studentName}</h2><p>for successfully completing</p><h2>{course.title}</h2><button id="download-certificate" onClick={downloadCertificate}>Download Certificate PDF</button></div></section>}
      {quizOpen && <QuizModal score={progress.quizIndex} onClose={() => setQuizOpen(false)} onSubmit={submitQuiz} quizIndex={quizIndex} selected={selected} setSelected={setSelected} answers={answers} />}
    </div>
  );
}

function QuizModal({ onClose, onSubmit, quizIndex, selected, setSelected }) {
  const question = quizQuestions[quizIndex];
  return (
    <div id="final-quiz-overlay"><div id="final-quiz-box"><div className="quiz-top"><h2>Final Course Quiz</h2><button className="quiz-close" onClick={onClose}>×</button></div><p className="quiz-progress-label">Question {quizIndex + 1} of {quizQuestions.length}</p><div className="quiz-progress"><div className="quiz-progress-fill" style={{ width: `${((quizIndex + 1) / quizQuestions.length) * 100}%` }} /></div><div className="quiz-question">{question.question}</div><div id="quiz-options">{question.options.map((option, index) => <button type="button" key={option} className={`quiz-option ${selected === index ? "selected" : ""}`} onClick={() => setSelected(index)}>{String.fromCharCode(65 + index)}. {option}</button>)}</div><button type="button" className="quiz-next" disabled={selected === null} onClick={onSubmit}>{quizIndex === quizQuestions.length - 1 ? "Submit Quiz" : "Next Question"}</button></div></div>
  );
}

export default function App() {
  return <Routes><Route path="/" element={<LoginPage />} /><Route path="/home" element={<HomePage />} /><Route path="/courses/:courseId" element={<CoursePage />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes>;
}

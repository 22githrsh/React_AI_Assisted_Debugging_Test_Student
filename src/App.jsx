import { useMemo, useState } from "react";
import { courses, weeklyActivity } from "./data";
import Header from "./components/Header";
import CourseCard from "./components/CourseCard";
import ActivityChart from "./components/ActivityChart";

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [showCompleted, setShowCompleted] = useState(false);

  const categories = ["All", "Frontend", "Backend", "Design", "AI"];

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesCategory = activeCategory === "All" || course.category === activeCategory;
      const matchesSearch = course.title.toLowerCase().includes(search);
      const matchesStatus = showCompleted ? course.progress === 100 : course.progress < 100;
      return matchesCategory && matchesSearch && matchesStatus;
    });
  }, [activeCategory, search]);

  const totalProgress = Math.round(
    courses.reduce((sum, course) => sum + course.progress, 0) / courses.length
  );

  const completedCourses = courses.filter((course) => course.progress === 100).length;
  const totalMinutes = weeklyActivity.reduce((sum, item) => sum + item.minutes, 0);

  function handleContinue(courseId) {
    const selectedCourse = courses.find((course) => course.id === courseId);
    alert(`Continue learning: ${selectedCourse.title}`);
  }

  return (
    <div className="app-shell">
      <Header />

      <main className="container">
        <section className="welcome">
          <div>
            <p className="eyebrow">MONDAY, 15 DECEMBER 2026</p>
            <h1>Keep your learning <span>in motion.</span></h1>
            <p className="subtext">A little progress every day adds up to something big.</p>
          </div>
          <div className="streak-card">
            <span className="streak-icon">✦</span>
            <div><strong>7 day streak</strong><small>You're building a great habit</small></div>
          </div>
        </section>

        <section className="stats-grid">
          <article className="stat-card">
            <span className="stat-label">Overall progress</span>
            <strong>{totalProgress}%</strong>
            <div className="mini-track"><div className="mini-fill" style={{ width: `${totalProgress}%` }} /></div>
          </article>
          <article className="stat-card">
            <span className="stat-label">Courses completed</span>
            <strong>{completedCourses}<small> / {courses.length}</small></strong>
            <span className="stat-note">Keep going, you're doing well</span>
          </article>
          <article className="stat-card">
            <span className="stat-label">Learning this week</span>
            <strong>{Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m</strong>
            <span className="stat-note">Across your learning sessions</span>
          </article>
        </section>

        <section className="content-grid">
          <div className="main-column">
            <div className="section-heading">
              <div>
                <p className="eyebrow">YOUR LIBRARY</p>
                <h2>My courses</h2>
              </div>
              <label className="search-box">
                <span>⌕</span>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search courses..."
                />
              </label>
            </div>

            <div className="filters">
              {categories.map((category) => (
                <button
                  key={category}
                  className={activeCategory === category ? "filter active" : "filter"}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
              <label className="completed-toggle">
                <input
                  type="checkbox"
                  checked={showCompleted}
                  onChange={(event) => setShowCompleted(event.target.value)}
                />
                Completed only
              </label>
            </div>

            <div className="course-list">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onContinue={handleContinue}
                />
              ))}
            </div>
          </div>

          <aside className="sidebar">
            <ActivityChart activity={weeklyActivity} />
            <div className="tip-card">
              <span className="tip-mark">✧</span>
              <p className="eyebrow">A QUICK REMINDER</p>
              <h3>Consistency beats intensity.</h3>
              <p>Try a focused 25-minute session today. You don't need a perfect day to make progress.</p>
              <button className="text-button" onClick={() => alert("Your focus session is ready!")}>
                Start a focus session <span>→</span>
              </button>
            </div>
          </aside>
        </section>

        <footer>Made for curious minds. Keep showing up.</footer>
      </main>
    </div>
  );
}

export default App;
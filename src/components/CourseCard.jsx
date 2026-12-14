function CourseCard({ course, onContinue }) {
  return (
    <article className="course-card">
      <div className={`course-art ${course.color}`}>
        <span>{course.category === "Frontend" ? "</>" : course.category === "Backend" ? "⌘" : course.category === "Design" ? "◈" : "✳"}</span>
      </div>
      <div className="course-info">
        <div className="course-meta"><span>{course.category}</span><span>{course.level}</span></div>
        <h3>{course.title}</h3>
        <p className="lesson-count">{course.completed} of {course.lessons} lessons completed · {course.duration}</p>
        <div className="progress-row">
          <div className="progress-track"><div className="progress-fill" style={{ width: `${course.progress}%` }} /></div>
          <strong>{course.progress}%</strong>
        </div>
      </div>
      <button className="continue-button" onClick={onContinue(course.id)}>
        {course.progress === 100 ? "Review" : "Continue"}
      </button>
    </article>
  );
}

export default CourseCard;
type Props = {
  startChat: () => void
}

export default function Dashboard({ startChat }: Props) {
  const studyTopics = ["Mathematics", "Computer Science", "Physics", "Literature"];

  return (
    <div className="dashboard fade-in">
      <div className="dashboard-content">
        <div className="welcome-badge">🎓 Your Personal Study Space</div>
        
        <h1 className="title">
          Ready to learn something new?
        </h1>
        
        <p className="subtitle">
          Ask questions, brainstorm essay ideas, or get step-by-step explanations from your AI tutor.
        </p>

        <div className="topic-grid">
          {studyTopics.map(topic => (
            <div key={topic} className="topic-card">
              <span className="topic-icon">📚</span>
              {topic}
            </div>
          ))}
        </div>

        <button className="start-btn" onClick={startChat}>
          Open Study Chat
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>
      </div>
    </div>
  )
}
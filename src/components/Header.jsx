function Header() {
  return (
    <header className="topbar">
      <div className="brand"><span className="brand-mark">L</span> learn<span>loop</span></div>
      <nav>
        <a className="nav-active" href="#">Overview</a>
        <a href="#">My learning</a>
        <a href="#">Resources</a>
      </nav>
      <div className="profile">
        <div className="avatar">HS</div>
        <div><strong>Harsh</strong><small>Student account</small></div>
      </div>
    </header>
  );
}

export default Header;
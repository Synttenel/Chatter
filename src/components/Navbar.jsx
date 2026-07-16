
function Navbar({ currentUser, onLogout }) {
  return (
    <nav className="nav">
      <div className="nav-logo">
        <h2>Chatter</h2>
      </div>

      <div className="nav-user">
        <img
          className="nav-image"
          src={currentUser.photoURL}
          alt={currentUser.displayName}
        />

        <span className="nav-text">
          {currentUser.displayName}
        </span>

        <button
          className="logout-button"
          onClick={onLogout}
        >
          Sair
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
function Navbar({ setIsLoggedIn }) {
  const user = sessionStorage.getItem("loggedUser");

  const logout = () => {
    sessionStorage.clear();
    setIsLoggedIn(false);
  };

  return (
    <div className="navbar">
      <h1>Health & Wellness</h1>
      <p>Non-Clinical Health Camp Registration Portal</p>

      {user && (
        <div className="nav-right">
          <span>Welcome, {user}</span>
          <button onClick={logout}>Logout</button>
        </div>
      )}
    </div>
  );
}

export default Navbar;

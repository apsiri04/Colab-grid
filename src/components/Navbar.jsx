import "../styles/Navbar.css";

function Navbar({ title }) {
  return (
    <div className="navbar">

      <h2>{title}</h2>

      <div className="navbar-right">

        <input
          type="text"
          placeholder="Search..."
          className="search-box"
        />

        <button className="notification-btn">
          🔔
        </button>

        <div className="profile">
          👤 Anchal
        </div>

      </div>

    </div>
  );
}

export default Navbar;
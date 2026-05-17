import { Link } from "react-router-dom";

function Sidebar() {

  return (

    <div className="sidebar">

      <h1 className="logo">
        🏥 MedCare
      </h1>

      <ul className="menu">

        <li>
          <Link to="/">
            📊 Dashboard
          </Link>
        </li>

        <li>
          <Link to="/add-medicine">
            💊 Add Medicine
          </Link>
        </li>

        <li>📦 Inventory</li>

        <li>📈 Reports</li>

        <li>⚙️ Settings</li>

      </ul>

    </div>
  );
}

export default Sidebar;
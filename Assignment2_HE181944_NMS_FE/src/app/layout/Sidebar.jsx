import { NavLink } from "react-router-dom";

function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const isAdmin = user.roles && user.roles.includes('ROLE_ADMIN'); 
  const isStaff = user.roles && user.roles.includes('ROLE_STAFF'); 

  const getNavLinkClass = ({ isActive }) => {
    return isActive 
      ? "nav-link active d-flex align-items-center" 
      : "nav-link link-dark d-flex align-items-center"; 
  };

  return (
    <div className="d-flex flex-column p-3 bg-white h-100">
      
      <div className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-dark text-decoration-none">
        <span className="fs-5 fw-bold text-primary">Admin Tools</span>
      </div>
      
      <hr />

      <ul className="nav nav-pills flex-column mb-auto">
        
        <li className="nav-item mb-2">
          <NavLink to="/dashboard" className={getNavLinkClass}>
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </NavLink>
        </li>

        {isStaff && (
          <>
            <li className="nav-item mb-2">
              <NavLink to="/category" className={getNavLinkClass}>
                <i className="bi bi-grid me-2"></i>
                Category
              </NavLink>
            </li>

            <li className="nav-item mb-2">
              <NavLink to="/news" className={getNavLinkClass}>
                <i className="bi bi-newspaper me-2"></i>
                News Management
              </NavLink>
            </li>
          </>
        )}

        {isAdmin && (
          <li className="nav-item mb-2">
            <NavLink to="/users" className={getNavLinkClass}>
              <i className="bi bi-people me-2"></i>
              Users
            </NavLink>
          </li>
        )}

      </ul>
      
      <hr />
      <div>
         <a href="#" className="d-flex align-items-center link-dark text-decoration-none">
           <i className="bi bi-box-arrow-right me-2"></i>
           <strong>Sign out</strong>
         </a>
      </div>
    </div>
  );
}

export default Sidebar;
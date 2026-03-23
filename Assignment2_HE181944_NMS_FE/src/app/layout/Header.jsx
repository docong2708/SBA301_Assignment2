import logo from "../../assets/logo.png";
import "bootstrap/js/dist/dropdown"; 

function Header() {
  return (

    <nav className="navbar navbar-expand navbar-light bg-white px-4 h-100">
      
      <div className="d-flex align-items-center">
        <a className="navbar-brand d-flex align-items-center" href="/">
          <img
            src={logo}
            alt="FUNews Logo"
            className="d-inline-block align-text-top rounded" 
            style={{ width: "40px", height: "40px", objectFit: "contain" }} 
          />
          <div className="ms-2 d-flex flex-column">
            <span className="fw-bold text-primary lh-1">FUNews</span>
            <span className="small text-muted" style={{ fontSize: "0.75rem" }}>Management System</span>
          </div>
        </a>
      </div>
      <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
        <ul className="navbar-nav align-items-center ms-auto">
          
          <li className="nav-item me-3">
            <a className="nav-link text-secondary position-relative" href="#">
              <i className="bi bi-bell fs-5"></i>
              <span className="position-absolute top-2 start-75 translate-middle p-1 bg-danger border border-light rounded-circle">
                <span className="visually-hidden">New alerts</span>
              </span>
            </a>
          </li>

          <li className="nav-item dropdown">
            <a 
              className="nav-link dropdown-toggle d-flex align-items-center" 
              href="#" 
              role="button" 
              data-bs-toggle="dropdown" 
              aria-expanded="false"
            >
              <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2" style={{width: "32px", height: "32px"}}>
                A
              </div>
              <span className="fw-medium text-dark">Admin User</span>
            </a>
            
            <ul className="dropdown-menu dropdown-menu-end border-0 shadow">
              <li><a className="dropdown-item" href="#"><i className="bi bi-person me-2"></i>Profile</a></li>
              <li><a className="dropdown-item" href="#"><i className="bi bi-gear me-2"></i>Settings</a></li>
              <li><hr className="dropdown-divider" /></li>
              <li><a className="dropdown-item text-danger" href="#"><i className="bi bi-box-arrow-right me-2"></i>Logout</a></li>
            </ul>
          </li>

        </ul>
      </div>
    </nav>
  );
}

export default Header;
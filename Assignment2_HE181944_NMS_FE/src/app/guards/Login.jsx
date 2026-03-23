import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    if (e) e.preventDefault();

    setError("");

    if (!username || !password) {
      setError("Please enter both username and password.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: username,
          password: password
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        let errorMessage = "Invalid username or password. Please try again.";

        try {
          const errData = JSON.parse(errorText);
          if (errData.message) errorMessage = errData.message;
        } catch (e) {
          console.error("Non-JSON error response:", errorText);
        }

        throw new Error(errorMessage);
      }

      const data = await response.json();

      localStorage.setItem("token", data.token || data.accessToken);

      const userInfo = {
        id: data.id,
        email: data.email,
        roles: data.roles
      };
      localStorage.setItem("user", JSON.stringify(userInfo));

      if (data.roles && data.roles.includes("ROLE_ADMIN")) {
        navigate("/users");
      } else if (data.roles && data.roles.includes("ROLE_STAFF")) {
        navigate("/news");
      } else {
        navigate("/dashboard");
      }

    } catch (err) {
      console.error("Login error:", err);
      setError(err.message === "Failed to fetch"
        ? "Network error. Please make sure the server is running."
        : err.message
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">

      <div className="card border-0 shadow-lg" style={{ maxWidth: "400px", width: "100%" }}>
        <div className="card-body p-5">

          <div className="text-center mb-4">
            <img
              src={logo}
              alt="Logo"
              className="mb-3"
              style={{ width: "60px", height: "60px", objectFit: "contain" }}
            />
            <h4 className="fw-bold text-dark">Welcome Back!</h4>
            <p className="text-muted small">Sign in to FUNews Management System</p>
          </div>

          {error && (
            <div className="alert alert-danger d-flex align-items-center py-2" role="alert">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              <div className="small">{error}</div>
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label fw-medium">Email / Username</label>
              <div className="input-group">
                <span className="input-group-text bg-white text-muted">
                  <i className="bi bi-person"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your email or username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoFocus
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-medium">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-white text-muted">
                  <i className="bi bi-lock"></i>
                </span>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isLoading}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 fw-bold shadow-sm"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Logging in...
                </>
              ) : "Log In"}
            </button>
          </form>

        </div>

        <div className="card-footer bg-white border-0 text-center py-3">
          <small className="text-muted">
            &copy; 2024 FUNews. All rights reserved.
          </small>
        </div>
      </div>
    </div>
  );
}

export default Login;
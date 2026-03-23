import { useState, useEffect } from "react"
import Layout from "../../../app/layout/Layout"

function Users() {
  const [users, setUsers] = useState([])

  const [userName, setUserName] = useState("")
  const [userEmail, setUserEmail] = useState("") 
  const [password, setPassword] = useState("") 
  const [role, setRole] = useState(2)

  const token = localStorage.getItem("token")

  const fetchUsers = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/admin/users", {
        headers: { "Authorization": `Bearer ${token}` }
      })
      if (response.ok) {
        const json = await response.json()
        setUsers(json.data || [])
      } else {
        console.error("Failed to fetch users")
      }
    } catch (error) {
      console.error("Error fetching data:", error)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleSave = async () => {
    if (!userName.trim()) {
      alert("Yêu cầu nhập tên người dùng")
      return
    }

    if (role === 1 && !password.trim()) {
      alert("Yêu cầu nhập mật khẩu cho Admin")
      return
    }

    try {
      const payload = { 
        accountName: userName, 
        accountEmail: userEmail,
        accountRole: role 
      }
      
      if (role === 1) {
        payload.password = password
      }

      const response = await fetch("http://localhost:8080/api/admin/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      })

      if (response.ok) {
        fetchUsers() 

        setUserName("")
        setUserEmail("")
        setPassword("")
        setRole(2)

        try {
          if (typeof window !== "undefined" && window.bootstrap) {
            const modalEl = document.getElementById('userModal');
            const modalInstance = window.bootstrap.Modal.getInstance(modalEl);
            if (modalInstance) {
              modalInstance.hide();
            }
          }
        } catch (modalError) {
          console.warn("Không thể đóng Modal tự động:", modalError);
        }

        alert("Thêm người dùng thành công!"); 

      } else {
        alert("Thêm người dùng thất bại. Vui lòng thử lại.")
      }
    } catch (error) {
      console.error("Error saving user:", error)
      alert("Lỗi mạng! Không thể kết nối đến server.")
    }
  }

  const handleDelete = async (id) => {
    if (!id) {
       alert("Không thể xóa: Thiếu ID người dùng.");
       return;
    }

    if (window.confirm("Bạn có chắc chắn muốn xóa người dùng này không?")) {
      try {
        const response = await fetch(`http://localhost:8080/api/admin/users/${id}`, {
          method: "DELETE",
          headers: { "Authorization": `Bearer ${token}` }
        })

        if (response.ok) {
          fetchUsers()
        } else {
          const errorMsg = await response.text()
          alert(errorMsg || "Không thể xóa người dùng này!")
        }
      } catch (error) {
        console.error("Error deleting user:", error)
      }
    }
  }

  const handleOpenAdd = () => {
    setUserName("")
    setUserEmail("")
    setPassword("")
    setRole(2)
  }

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold text-dark mb-0">Quản lý người dùng</h3>
        <button
          className="btn btn-primary shadow-sm"
          data-bs-toggle="modal"
          data-bs-target="#userModal"
          onClick={handleOpenAdd}
        >
          <i className="bi bi-person-plus-fill me-2"></i>
          Thêm người dùng
        </button>
      </div>

      <div className="card border-0 shadow-sm rounded-3">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="py-3 ps-4">ID</th>
                  <th className="py-3">Thông tin</th>
                  <th className="py-3">Vai trò</th>
                  <th className="py-3 text-end pe-4">Hành động</th>
                </tr>
              </thead>

              <tbody>
                {users.map((u, index) => {
                  const userId = u.id || u.accountId || index; 
                  return (
                  <tr key={userId}>
                    <td className="ps-4 fw-bold text-muted">#{userId}</td>
                    
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="bg-primary-subtle text-primary rounded-circle d-flex align-items-center justify-content-center me-3 fw-bold" style={{ width: "40px", height: "40px", flexShrink: 0 }}>
                          {u.accountName ? u.accountName.charAt(0).toUpperCase() : "?"}
                        </div>
                        <div>
                          <span className="fw-medium d-block">{u.accountName}</span>
                          <span className="text-muted small">{u.accountEmail}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      {u.accountRole === 1
                        ? <span className="badge bg-primary">Admin</span>
                        : <span className="badge bg-secondary">Staff</span>
                      }
                    </td>

                    <td className="text-end pe-4">
                      <button
                        className="btn btn-sm btn-outline-danger border-0 bg-danger-subtle text-danger"
                        onClick={() => handleDelete(u.id || u.accountId)}
                        title="Delete"
                      >
                        <i className="bi bi-trash fs-6"></i> Xóa
                      </button>
                    </td>
                  </tr>
                )})}
                {users.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center py-4 text-muted">Không tìm thấy người dùng nào.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="modal fade" id="userModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            
            <div className="modal-header bg-white">
              <h5 className="modal-title fw-bold">Thêm người dùng mới</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label fw-medium">Vai trò</label>
                <select
                  className="form-select"
                  value={role}
                  onChange={(e) => setRole(Number(e.target.value))}
                >
                  <option value={1}>Admin</option>
                  <option value={2}>Staff</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium">Tên người dùng</label>
                <input
                  className="form-control"
                  placeholder="Nhập tên người dùng"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Nhập email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                />
              </div>

              {role === 1 && (
                <div className="mb-3">
                  <label className="form-label fw-medium">Mật khẩu</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Nhập mật khẩu cho Admin"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="modal-footer bg-light border-top-0">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Hủy</button>
              <button className="btn btn-primary px-4" onClick={handleSave}>
                Tạo người dùng
              </button>
            </div>

          </div>
        </div>
      </div>

    </Layout>
  )
}

export default Users
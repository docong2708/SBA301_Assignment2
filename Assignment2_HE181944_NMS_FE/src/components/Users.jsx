import { useState } from "react"
import Layout from "../../../app/layout/Layout"

function Users() {

  const [users, setUsers] = useState([
    { id: 1, name: "Admin", role: 1 },
    { id: 2, name: "Staff A", role: 2 },
    { id: 3, name: "Staff B", role: 2 },
  ])

  const [userName, setUserName] = useState("")
  const [role, setRole] = useState(2)
  const [selectedUser, setSelectedUser] = useState(null)

  const handleSave = () => {
    if (!userName.trim()) {
      alert("User name is required")
      return
    }

    if (selectedUser) {
      setUsers(users.map(u =>
        u.id === selectedUser.id
          ? { ...u, name: userName, role }
          : u
      ))
    } else {
      const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name: userName,
        role
      }
      setUsers([...users, newUser])
    }

    setUserName("")
    setSelectedUser(null)
    setRole(2)

    const modalEl = document.getElementById('userModal')
    const modalInstance = window.bootstrap.Modal.getInstance(modalEl)
    if (modalInstance) modalInstance.hide()
  }

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter(u => u.id !== id))
    }
  }

  const handleOpenAdd = () => {
    setSelectedUser(null)
    setUserName("")
    setRole(2)
  }

  const handleOpenEdit = (user) => {
    setSelectedUser(user)
    setUserName(user.name)
    setRole(user.role)
  }

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold text-dark mb-0">User Management</h3>
        <button
          className="btn btn-primary shadow-sm"
          data-bs-toggle="modal"
          data-bs-target="#userModal"
          onClick={handleOpenAdd}
        >
          <i className="bi bi-person-plus-fill me-2"></i>
          Add User
        </button>
      </div>

      <div className="card border-0 shadow-sm rounded-3">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="py-3 ps-4">ID</th>
                  <th className="py-3">User Info</th>
                  <th className="py-3">Role</th>
                  <th className="py-3 text-end pe-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td className="ps-4 fw-bold text-muted">#{u.id}</td>
                    
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="bg-primary-subtle text-primary rounded-circle d-flex align-items-center justify-content-center me-3 fw-bold" style={{ width: "40px", height: "40px" }}>
                          {u.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="fw-medium">{u.name}</span>
                      </div>
                    </td>

                    <td>
                      {u.role === 1
                        ? <span className="badge bg-primary">Admin</span>
                        : <span className="badge bg-secondary">Staff</span>
                      }
                    </td>

                    <td className="text-end pe-4">
                      <button
                        className="btn btn-sm btn-outline-primary me-2 border-0 bg-primary-subtle text-primary"
                        data-bs-toggle="modal"
                        data-bs-target="#userModal"
                        onClick={() => handleOpenEdit(u)}
                        title="Edit"
                      >
                        <i className="bi bi-pencil-square fs-6"></i>
                      </button>

                      <button
                        className="btn btn-sm btn-outline-danger border-0 bg-danger-subtle text-danger"
                        onClick={() => handleDelete(u.id)}
                        title="Delete"
                      >
                        <i className="bi bi-trash fs-6"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="modal fade" id="userModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            
            <div className="modal-header bg-white">
              <h5 className="modal-title fw-bold">
                {selectedUser ? "Update User" : "Add New User"}
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label fw-medium">Full Name</label>
                <input
                  className="form-control"
                  placeholder="Enter user name"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium">Role</label>
                <select
                  className="form-select"
                  value={role}
                  onChange={(e) => setRole(Number(e.target.value))}
                >
                  <option value="1">Admin</option>
                  <option value="2">Staff</option>
                </select>
              </div>
            </div>

            <div className="modal-footer bg-light border-top-0">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
              <button className="btn btn-primary px-4" onClick={handleSave}>
                Save Changes
              </button>
            </div>

          </div>
        </div>
      </div>

    </Layout>
  )
}

export default Users
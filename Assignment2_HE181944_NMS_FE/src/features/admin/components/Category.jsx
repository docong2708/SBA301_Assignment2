import { useState, useEffect } from "react";
import Layout from "../../../app/layout/Layout";

function Category() {
  const [categories, setCategories] = useState([]);
  const [keyword, setKeyword] = useState("");

  const token = localStorage.getItem("token");

  const fetchCategories = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/user/categories", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      if (response.ok) {
        const json = await response.json();
        setCategories(json.data || []); 
      } else {
        console.error("Failed to fetch categories");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        const response = await fetch(`http://localhost:8080/api/user/categories/${id}`, {
          method: "DELETE",
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });

        if (response.ok) {
          fetchCategories();
        } else {
          const errorMessage = await response.text();
          alert(errorMessage || "Cannot delete this category!");
        }
      } catch (error) {
        console.error("Error deleting category:", error);
      }
    }
  };

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0 fw-bold text-dark">Category Management</h3>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item"><a href="#" className="text-decoration-none">Dashboard</a></li>
            <li className="breadcrumb-item active" aria-current="page">Categories</li>
          </ol>
        </nav>
      </div>

      <div className="card shadow-sm border-0 rounded-3">
        <div className="card-body p-4">

          <div className="row mb-4 g-3">
            <div className="col-md-5">
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="bi bi-search text-muted"></i>
                </span>
                <input
                  type="text"
                  className="form-control bg-light border-start-0 ps-0"
                  placeholder="Search category by name..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th scope="col" className="py-3 ps-3" style={{ width: "80px" }}>ID</th>
                  <th scope="col" className="py-3" style={{ width: "250px" }}>Name</th>
                  <th scope="col" className="py-3">Description</th>
                  <th scope="col" className="py-3 text-end pe-4" style={{ width: "100px" }}>Action</th>
                </tr>
              </thead>

              <tbody>
                {categories.filter((c) =>
                  c.categoryName && c.categoryName.toLowerCase().includes(keyword.toLowerCase())
                ).length > 0 ? (
                  categories
                    .filter((c) =>
                      c.categoryName && c.categoryName.toLowerCase().includes(keyword.toLowerCase())
                    )
                    .map((c) => {
                      const currentId = c.categoryId || c.id; 
                      return (
                        <tr key={currentId}>
                          <td className="fw-bold ps-3">#{currentId}</td>
                          <td className="fw-medium text-dark">{c.categoryName}</td>
                          <td className="text-muted text-truncate" style={{ maxWidth: "300px" }}>
                            {c.categoryDescription || "N/A"}
                          </td>
                          <td className="text-end pe-3">
                            <button
                              className="btn btn-sm btn-outline-danger rounded-2"
                              onClick={() => handleDelete(currentId)}
                              title="Delete"
                            >
                              <i className="bi bi-trash"></i> Delete
                            </button>
                          </td>
                        </tr>
                      );
                    })
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-5 text-muted">
                      <i className="bi bi-inbox fs-1 d-block mb-2"></i>
                      No categories found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </Layout>
  );
}

export default Category;
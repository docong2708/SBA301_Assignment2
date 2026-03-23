import { useState } from "react";
import Layout from "../../../app/layout/Layout";

function News() {
  const categories = ["Technology", "Education", "Sports", "Business"];

  const [newsList, setNewsList] = useState([
    { id: 1, title: "AI revolution in 2024", category: "Technology", status: 1, date: "2023-10-25", views: 1200 },
    { id: 2, title: "New scholarship programs", category: "Education", status: 1, date: "2023-10-24", views: 850 },
    { id: 3, title: "Local startup raises $5M", category: "Business", status: 0, date: "2023-10-23", views: 400 },
  ]);

  const [formData, setFormData] = useState({
    id: null,
    title: "",
    category: categories[0],
    status: 1,
    content: "", 
  });

  const [keyword, setKeyword] = useState("");


  const handleOpenModal = (item = null) => {
    if (item) {
      setFormData({ ...item, content: "Sample content..." });
    } else {
      setFormData({ id: null, title: "", category: categories[0], status: 1, content: "" });
    }
  };

  const handleSave = () => {
    if (!formData.title.trim()) {
      alert("Title is required!");
      return;
    }

    if (formData.id) {
      const updatedList = newsList.map((n) =>
        n.id === formData.id ? { ...formData, date: n.date, views: n.views } : n
      );
      setNewsList(updatedList);
    } else {
      const newNews = {
        ...formData,
        id: Date.now(), 
        date: new Date().toISOString().split('T')[0],
        views: 0
      };
      setNewsList([newNews, ...newsList]);
    }

    const btnClose = document.getElementById("closeModalBtn");
    if(btnClose) btnClose.click();
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this news?")) {
      setNewsList(newsList.filter((n) => n.id !== id));
    }
  };

  return (
    <Layout>
      
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 className="mb-0 fw-bold text-dark">News Management</h3>
            <p className="text-muted small mb-0">Manage and publish your articles</p>
        </div>
        <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
                <li className="breadcrumb-item"><a href="#" className="text-decoration-none">Dashboard</a></li>
                <li className="breadcrumb-item active">News</li>
            </ol>
        </nav>
      </div>

      <div className="card shadow-sm border-0 rounded-3">
        <div className="card-body p-4">
            
            <div className="row g-3 mb-4">
                <div className="col-md-4">
                    <div className="input-group">
                        <span className="input-group-text bg-light border-end-0"><i className="bi bi-search text-muted"></i></span>
                        <input 
                            className="form-control bg-light border-start-0 ps-0" 
                            placeholder="Search news title..." 
                            onChange={(e) => setKeyword(e.target.value)}
                        />
                    </div>
                </div>
                <div className="col-md-3">
                     <select className="form-select bg-light" onChange={(e) => setKeyword(e.target.value)}>
                        <option value="">All Categories</option>
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                     </select>
                </div>
                <div className="col-md-5 text-md-end">
                    <button 
                        className="btn btn-primary px-4" 
                        data-bs-toggle="modal" 
                        data-bs-target="#newsModal"
                        onClick={() => handleOpenModal(null)}
                    >
                        <i className="bi bi-plus-lg me-2"></i>Create News
                    </button>
                </div>
            </div>

            <div className="table-responsive">
                <table className="table table-hover align-middle">
                    <thead className="table-light">
                        <tr>
                            <th style={{width: "300px"}}>Article Info</th>
                            <th>Category</th>
                            <th>Date</th>
                            <th>Views</th>
                            <th>Status</th>
                            <th className="text-end">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {newsList
                            .filter(n => 
                                n.title.toLowerCase().includes(keyword.toLowerCase()) || 
                                n.category.toLowerCase().includes(keyword.toLowerCase())
                            )
                            .map(n => (
                            <tr key={n.id}>
                                <td>
                                    <div className="d-flex align-items-center">
                                        <div className="bg-secondary-subtle rounded d-flex align-items-center justify-content-center me-3" style={{width: "48px", height: "48px"}}>
                                            <i className="bi bi-image text-secondary fs-4"></i>
                                        </div>
                                        <div>
                                            <h6 className="mb-0 fw-medium text-dark text-truncate" style={{maxWidth: "200px"}}>{n.title}</h6>
                                        </div>
                                    </div>
                                </td>
                                
                                <td><span className="badge bg-light text-dark border">{n.category}</span></td>
                                
                                <td className="text-muted small">
                                    <i className="bi bi-calendar3 me-1"></i> {n.date}
                                </td>
                                
                                <td className="text-muted small">
                                    <i className="bi bi-eye me-1"></i> {n.views}
                                </td>
                                
                                <td>
                                    {n.status === 1 
                                        ? <span className="badge bg-success-subtle text-success rounded-pill"><i className="bi bi-check-circle me-1"></i>Active</span> 
                                        : <span className="badge bg-secondary-subtle text-secondary rounded-pill"><i className="bi bi-slash-circle me-1"></i>Hidden</span>
                                    }
                                </td>
                                
                                <td className="text-end">
                                    <button 
                                        className="btn btn-sm btn-outline-primary me-2 border-0 bg-primary-subtle text-primary"
                                        data-bs-toggle="modal"
                                        data-bs-target="#newsModal"
                                        onClick={() => handleOpenModal(n)}
                                    >
                                        <i className="bi bi-pencil-fill"></i>
                                    </button>
                                    <button 
                                        className="btn btn-sm btn-outline-danger border-0 bg-danger-subtle text-danger"
                                        onClick={() => handleDelete(n.id)}
                                    >
                                        <i className="bi bi-trash-fill"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
      </div>

      <div className="modal fade" id="newsModal" tabIndex="-1">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content border-0 shadow-lg">
            
            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title fw-bold">
                {formData.id ? "Edit Article" : "Create New Article"}
              </h5>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" id="closeModalBtn"></button>
            </div>

            <div className="modal-body p-4">
                <div className="row g-3">
                    
                    <div className="col-md-8">
                        <div className="mb-3">
                            <label className="form-label fw-medium">News Title <span className="text-danger">*</span></label>
                            <input
                                className="form-control"
                                placeholder="Enter article title..."
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>
                        
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label fw-medium">Category</label>
                                <select
                                    className="form-select"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                >
                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label fw-medium">Status</label>
                                <select
                                    className="form-select"
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: Number(e.target.value) })}
                                >
                                    <option value={1}>Active (Publish)</option>
                                    <option value={0}>Inactive (Draft)</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <label className="form-label fw-medium">Thumbnail</label>
                        <div className="border rounded bg-light d-flex flex-column align-items-center justify-content-center text-muted p-3" style={{height: "145px", borderStyle: "dashed !important"}}>
                             <i className="bi bi-cloud-arrow-up fs-1 mb-2"></i>
                             <small>Click to upload</small>
                        </div>
                    </div>

                    <div className="col-12">
                        <label className="form-label fw-medium">Content</label>
                        <textarea 
                            className="form-control" 
                            rows="5" 
                            placeholder="Write your article content here..."
                            value={formData.content}
                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        ></textarea>
                    </div>

                </div>
            </div>

            <div className="modal-footer bg-light">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
              <button type="button" className="btn btn-primary px-4" onClick={handleSave}>
                 <i className="bi bi-save me-2"></i>Save Article
              </button>
            </div>

          </div>
        </div>
      </div>

    </Layout>
  );
}

export default News;
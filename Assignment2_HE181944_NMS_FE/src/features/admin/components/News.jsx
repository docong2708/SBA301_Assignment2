import { useState, useEffect } from "react";
import Layout from "../../../app/layout/Layout";

function News() {
  const [newsList, setNewsList] = useState([]);

  const [formData, setFormData] = useState({
    id: null,
    newsTitle: "",
    headline: "",
    newsContent: "",
    newsSource: "",
    newsStatus: 1,
    categoryId: "",
    accountId: "", 
  });

  const [keyword, setKeyword] = useState("");
  const token = localStorage.getItem("token");

  const fetchData = async () => {
    try {
      const newsResponse = await fetch("http://localhost:8080/api/articles", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (newsResponse.ok) {
        const json = await newsResponse.json();
        setNewsList(json.data || []);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenModal = (item = null) => {
    if (item) {
      setFormData({ 
        id: item.newsArticleId, 
        newsTitle: item.newsTitle || "", 
        headline: item.headline || "",
        newsContent: item.newsContent || "", 
        newsSource: item.newsSource || "",
        newsStatus: item.newsStatus || 1, 
        categoryId: item.category?.categoryId || item.category?.id || "", 
        accountId: item.createdBy?.accountId || "", 
      });
    } else {
      setFormData({ 
        id: null, 
        newsTitle: "", 
        headline: "",
        newsContent: "", 
        newsSource: "",
        newsStatus: 1, 
        categoryId: "", 
        accountId: "",
      });
    }
  };

  const handleSave = async () => {
    if (!formData.newsTitle.trim() || !formData.categoryId || !formData.accountId) {
      alert("Vui lòng nhập đủ các trường bắt buộc (Title, Category ID, Account ID)!");
      return;
    }

    try {
      const isUpdate = Boolean(formData.id);
      const url = isUpdate 
          ? `http://localhost:8080/api/articles/${formData.id}` 
          : "http://localhost:8080/api/articles";
      const method = isUpdate ? "PUT" : "POST";

      const payload = {
        newsTitle: formData.newsTitle,
        headline: formData.headline,
        newsContent: formData.newsContent,
        newsSource: formData.newsSource,
        newsStatus: Number(formData.newsStatus),
        categoryId: Number(formData.categoryId),
        accountId: Number(formData.accountId),
        tagIds: [] 
      };

      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload), 
      });

      if (response.ok) {
        fetchData();
        const btnClose = document.getElementById("closeModalBtn");
        if(btnClose) btnClose.click();
        alert(isUpdate ? "Cập nhật thành công!" : "Tạo bài viết thành công!");
      } else {
        alert("Lưu thất bại! Hãy kiểm tra lại Backend Log.");
      }
    } catch (error) {
      console.error("Error saving news:", error);
      alert("Lỗi mạng!");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa bài viết này không?")) {
      try {
        const response = await fetch(`http://localhost:8080/api/articles/${id}`, {
          method: "DELETE",
          headers: { "Authorization": `Bearer ${token}` }
        });
        if (response.ok) {
          fetchData(); 
        } else {
          alert("Không thể xóa bài viết này!");
        }
      } catch (error) {
        console.error("Error deleting news:", error);
      }
    }
  };

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 className="mb-0 fw-bold text-dark">News Management</h3>
            <p className="text-muted small mb-0">Manage and publish your articles</p>
        </div>
      </div>

      <div className="card shadow-sm border-0 rounded-3">
        <div className="card-body p-4">
            <div className="row g-3 mb-4">
                <div className="col-md-5">
                    <div className="input-group">
                        <span className="input-group-text bg-light border-end-0"><i className="bi bi-search text-muted"></i></span>
                        <input 
                            className="form-control bg-light border-start-0 ps-0" 
                            placeholder="Search news title..." 
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                        />
                    </div>
                </div>
                <div className="col-md-7 text-md-end">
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
                            <th>Status</th>
                            <th className="text-end">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {newsList
                            .filter(n => {
                                const titleStr = n.newsTitle || "";
                                return titleStr.toLowerCase().includes(keyword.toLowerCase());
                            })
                            .map(n => (
                            <tr key={n.newsArticleId}>
                                <td>
                                    <div className="d-flex align-items-center">
                                        <div className="bg-secondary-subtle rounded d-flex align-items-center justify-content-center me-3" style={{width: "48px", height: "48px", flexShrink: 0}}>
                                            <i className="bi bi-image text-secondary fs-4"></i>
                                        </div>
                                        <div>
                                            <h6 className="mb-0 fw-medium text-dark text-truncate" style={{maxWidth: "200px"}} title={n.newsTitle}>{n.newsTitle}</h6>
                                        </div>
                                    </div>
                                </td>
                                
                                <td><span className="badge bg-light text-dark border">{n.category?.categoryName || n.category?.id || "Uncategorized"}</span></td>
                                
                                <td className="text-muted small">
                                    <i className="bi bi-calendar3 me-1"></i> 
                                    {n.createdDate ? new Date(n.createdDate).toLocaleDateString() : "N/A"}
                                </td>
                                
                                <td>
                                    {n.newsStatus === 1 
                                        ? <span className="badge bg-success-subtle text-success rounded-pill"><i className="bi bi-check-circle me-1"></i>Active</span> 
                                        : <span className="badge bg-secondary-subtle text-secondary rounded-pill"><i className="bi bi-slash-circle me-1"></i>Draft</span>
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
                                        onClick={() => handleDelete(n.newsArticleId)}
                                    >
                                        <i className="bi bi-trash-fill"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {newsList.length === 0 && (
                          <tr>
                            <td colSpan="5" className="text-center py-4 text-muted">No articles found.</td>
                          </tr>
                        )}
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
                    
                    <div className="col-md-6 mb-2">
                        <label className="form-label fw-medium">Title <span className="text-danger">*</span></label>
                        <input
                            className="form-control"
                            placeholder="News title..."
                            value={formData.newsTitle}
                            onChange={(e) => setFormData({ ...formData, newsTitle: e.target.value })}
                        />
                    </div>
                    <div className="col-md-6 mb-2">
                        <label className="form-label fw-medium">Headline</label>
                        <input
                            className="form-control"
                            placeholder="Headline..."
                            value={formData.headline}
                            onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
                        />
                    </div>

                    <div className="col-md-6 mb-2">
                        <label className="form-label fw-medium">News Source</label>
                        <input
                            className="form-control"
                            placeholder="CNN, VNExpress..."
                            value={formData.newsSource}
                            onChange={(e) => setFormData({ ...formData, newsSource: e.target.value })}
                        />
                    </div>
                    <div className="col-md-6 mb-2">
                        <label className="form-label fw-medium">Account ID <span className="text-danger">*</span></label>
                        <input
                            type="number"
                            className="form-control"
                            placeholder="Ví dụ: 1"
                            value={formData.accountId}
                            onChange={(e) => setFormData({ ...formData, accountId: e.target.value })}
                        />
                    </div>
                    
                    <div className="col-md-6 mb-2">
                        <label className="form-label fw-medium">Category ID <span className="text-danger">*</span></label>
                        <input
                            type="number"
                            className="form-control"
                            placeholder="Ví dụ: 1, 2..."
                            value={formData.categoryId}
                            onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                        />
                    </div>
                    <div className="col-md-6 mb-2">
                        <label className="form-label fw-medium">Status</label>
                        <select
                            className="form-select"
                            value={formData.newsStatus}
                            onChange={(e) => setFormData({ ...formData, newsStatus: Number(e.target.value) })}
                        >
                            <option value={1}>Active</option>
                            <option value={2}>Draft / Pending</option>
                            <option value={0}>Inactive</option>
                        </select>
                    </div>

                    <div className="col-12">
                        <label className="form-label fw-medium">Content</label>
                        <textarea 
                            className="form-control" 
                            rows="5" 
                            placeholder="Write your article content here..."
                            value={formData.newsContent}
                            onChange={(e) => setFormData({ ...formData, newsContent: e.target.value })}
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
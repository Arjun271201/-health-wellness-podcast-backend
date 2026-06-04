import React, { useState } from "react";
import "./PodcastList.css";

const API = "http://localhost:8080/hw-podcast-admin/backend/podcasts.php";

const ITEMS_PER_PAGE = 9;

const PodcastList = ({ podcasts, onEdit, onDeleted }) => {
  const [visible,   setVisible]   = useState(ITEMS_PER_PAGE);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmId,  setConfirmId]  = useState(null);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      const res  = await fetch(`${API}?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) onDeleted();
    } catch {
      alert("Delete failed. Check server connection.");
    }
    setDeletingId(null);
    setConfirmId(null);
  };

  const shown = podcasts.slice(0, visible);

  return (
    <section className="list-section">
      <div className="list-header">
        <h2>📋 List of Podcasts</h2>
      </div>

      {podcasts.length === 0 ? (
        <div className="empty-state">No podcasts yet. Add one above! 🎙️</div>
      ) : (
        <>
          <div className="podcast-grid">
            {shown.map((p) => (
              <div key={p.id} className="podcast-card">
                <div className="card-img-wrap">
                  <img
                    src={p.thumbnail || "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=280&fit=crop"}
                    alt={p.title}
                    className="card-img"
                    onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=280&fit=crop"; }}
                  />
                  <div className="card-actions-overlay">
                    <button className="action-btn edit-btn" onClick={() => onEdit(p)}>
                      ✏️ Edit
                    </button>
                    <span className="action-sep">|</span>
                    {confirmId === p.id ? (
                      <span className="confirm-row">
                        <button className="action-btn confirm-yes" onClick={() => handleDelete(p.id)} disabled={deletingId === p.id}>
                          {deletingId === p.id ? "..." : "Yes"}
                        </button>
                        <button className="action-btn confirm-no" onClick={() => setConfirmId(null)}>No</button>
                      </span>
                    ) : (
                      <button className="action-btn delete-btn" onClick={() => setConfirmId(p.id)}>
                        🗑️ Delete
                      </button>
                    )}
                  </div>
                </div>
                <div className="card-body">
                  <span className="card-date">{p.date_added}</span>
                  <h3 className="card-title">{p.title}</h3>
                  <p className="card-desc">{p.description}</p>
                  <button className="play-btn">▶ Play Now</button>
                </div>
              </div>
            ))}
          </div>

          {visible < podcasts.length && (
            <div className="view-all-wrap">
              <button className="view-all-btn" onClick={() => setVisible(podcasts.length)}>
                View All
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default PodcastList;

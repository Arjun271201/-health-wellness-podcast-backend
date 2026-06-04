import React, { useState, useEffect, useCallback } from "react";
import Navbar      from "./components/Navbar";
import StatsCard   from "./components/StatsCard";
import PodcastForm from "./components/PodcastForm";
import PodcastList from "./components/PodcastList";
import "./App.css";

const API = "http://localhost:8080/hw-podcast-admin/backend/podcasts.php";

function App() {
  const [podcasts,  setPodcasts]  = useState([]);
  const [editData,  setEditData]  = useState(null);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState(null);

  const fetchPodcasts = useCallback(async () => {
    setLoading(true);
    try {
      const res  = await fetch(API);
      const data = await res.json();
      if (data.success) setPodcasts(data.data);
    } catch {
      setError("Could not connect to server. Make sure XAMPP/WAMP is running.");
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetchPodcasts(); }, [fetchPodcasts]);

  const handleEdit   = (podcast) => { setEditData(podcast); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const handleCancel = ()        => setEditData(null);
  const handleSuccess = ()       => { setEditData(null); fetchPodcasts(); };

  return (
    <div className="app">
      <Navbar />

      <main className="main-content">
        {error && <div className="global-error">⚠️ {error}</div>}

        {/* Top Section: Form + Stats */}
        <div className="top-grid">
          <PodcastForm
            editData={editData}
            onSuccess={handleSuccess}
            onCancel={handleCancel}
          />
          <StatsCard total={loading ? "..." : podcasts.length} />
        </div>

        {/* Podcast List */}
        {loading ? (
          <div className="loading">Loading podcasts...</div>
        ) : (
          <PodcastList
            podcasts={podcasts}
            onEdit={handleEdit}
            onDeleted={fetchPodcasts}
          />
        )}
      </main>
    </div>
  );
}

export default App;

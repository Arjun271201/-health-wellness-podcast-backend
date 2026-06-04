import React, { useState, useEffect, useRef } from "react";
import "./PodcastForm.css";

const API = "http://localhost:8080/hw-podcast-admin/backend/podcasts.php";

// ── Regex Rules ──────────────────────────────────────────────────
const REGEX = {
  title:    /^[a-zA-Z0-9\s\-&'\.]{3,255}$/,
  url:      /^https?:\/\/[^\s$.?#].[^\s]*$/,
  category: /^[a-zA-Z\s'\-]{2,100}$/,
};

const EMPTY = { title: "", description: "", thumbnail: "", file_url: "", category: "" };

const PodcastForm = ({ editData, onSuccess, onCancel }) => {
  const [form,    setForm]    = useState(EMPTY);
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);
  const [msg,     setMsg]     = useState(null);
  const thumbnailInputRef = useRef(null);
  const fileInputRef = useRef(null);

  const isDataUrl = (value) => /^data:[a-z]+\/[a-z0-9.+-]+;base64,/.test(value);

  useEffect(() => {
    if (editData) setForm(editData);
    else          setForm(EMPTY);
    setErrors({});
    setMsg(null);
  }, [editData]);

  // ── Field-level Validation ───────────────────────────────────
  const validate = (name, value) => {
    switch (name) {
      case "title":
        if (!value.trim())                    return "Title is required.";
        if (!REGEX.title.test(value.trim()))  return "Title: 3–255 chars, letters/numbers/spaces/hyphens only.";
        return "";
      case "description":
        if (!value.trim())                    return "Description is required.";
        if (value.trim().length < 10)         return "Description must be at least 10 characters.";
        return "";
      case "thumbnail":
        if (value && !REGEX.url.test(value) && !isDataUrl(value)) return "Thumbnail must be a valid http/https URL or a local image file.";
        return "";
      case "file_url":
        if (value && !REGEX.url.test(value) && !isDataUrl(value)) return "File URL must be a valid http/https URL or a local audio file.";
        return "";
      case "category":
        if (value && !REGEX.category.test(value)) return "Category: letters and spaces only (2–100 chars).";
        return "";
      default: return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleBrowseClick = (field) => {
    if (field === "thumbnail") thumbnailInputRef.current?.click();
    if (field === "file_url") fileInputRef.current?.click();
  };

  const handleFileInputChange = async (field, e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const value = reader.result;
      setForm(prev => ({ ...prev, [field]: value }));
      setErrors(prev => ({ ...prev, [field]: validate(field, value) }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all fields
    const newErrors = {};
    Object.keys(form).forEach(k => { newErrors[k] = validate(k, form[k]); });
    setErrors(newErrors);
    if (Object.values(newErrors).some(v => v)) return;

    setLoading(true);
    setMsg(null);

    try {
      const url    = editData ? `${API}?id=${editData.id}` : API;
      const method = editData ? "PUT" : "POST";
      const res    = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setMsg({ type: "success", text: data.message });
        setForm(EMPTY);
        onSuccess();
      } else {
        const errText = data.errors ? data.errors.join(" | ") : data.message;
        setMsg({ type: "error", text: errText });
      }
    } catch {
      setMsg({ type: "error", text: "Server error. Make sure PHP backend is running." });
    }
    setLoading(false);
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <h2>{editData ? "✏️ Edit Podcast" : "➕ Add New Podcast"}</h2>
      </div>

      {msg && <div className={`form-msg ${msg.type}`}>{msg.text}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Podcast Name <span className="req">*</span></label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter title here..."
            className={errors.title ? "input-error" : ""}
          />
          {errors.title && <span className="err-msg">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label>Podcast Description <span className="req">*</span></label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Enter description here..."
            rows={3}
            className={errors.description ? "input-error" : ""}
          />
          {errors.description && <span className="err-msg">{errors.description}</span>}
        </div>

        <div className="form-group">
          <label>Podcast Thumbnail URL</label>
          <div className="input-row">
            <input
              type="text"
              name="thumbnail"
              value={form.thumbnail}
              onChange={handleChange}
              placeholder="Enter URL or browse in local computer..."
              className={errors.thumbnail ? "input-error" : ""}
            />
            <button type="button" className="browse-btn" onClick={() => handleBrowseClick("thumbnail")}>Browse</button>
            <input
              type="file"
              accept="image/*"
              ref={thumbnailInputRef}
              style={{ display: "none" }}
              onChange={(e) => handleFileInputChange("thumbnail", e)}
            />
          </div>
          {errors.thumbnail && <span className="err-msg">{errors.thumbnail}</span>}
        </div>

        <div className="form-group">
          <label>Podcast File URL</label>
          <div className="input-row">
            <input
              type="text"
              name="file_url"
              value={form.file_url}
              onChange={handleChange}
              placeholder="Enter URL or browse in local computer..."
              className={errors.file_url ? "input-error" : ""}
            />
            <button type="button" className="browse-btn" onClick={() => handleBrowseClick("file_url")}>Browse</button>
            <input
              type="file"
              accept="audio/*"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={(e) => handleFileInputChange("file_url", e)}
            />
          </div>
          {errors.file_url && <span className="err-msg">{errors.file_url}</span>}
        </div>

        <div className="form-group">
          <label>Category</label>
          <input
            type="text"
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="e.g. Mindfulness, Fitness, Nutrition..."
            className={errors.category ? "input-error" : ""}
          />
          {errors.category && <span className="err-msg">{errors.category}</span>}
        </div>

        <hr className="form-divider" />

        <div className="form-actions">
          <button type="submit" className="btn-add" disabled={loading}>
            {loading ? "Saving..." : (editData ? "Update Podcast" : "Add Podcast")}
          </button>
          <button type="button" className="btn-cancel" onClick={() => { setForm(EMPTY); setErrors({}); setMsg(null); onCancel(); }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default PodcastForm;

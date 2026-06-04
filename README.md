# 🎙️ VitaWell – Health & Wellness Podcast Admin Panel
### Task 2: Admin Page with CRUD + PHP + MySQL

---

## 📁 Project Structure

```
hw-podcast-admin/
├── backend/
│   ├── config.php          # MySQL DB connection settings
│   └── podcasts.php        # REST API (GET/POST/PUT/DELETE)
├── database/
│   └── schema.sql          # DB schema + 12 sample records
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Top navbar (Admin + Logout)
│   │   │   ├── Navbar.css
│   │   │   ├── StatsCard.jsx       # Total Podcasts counter
│   │   │   ├── StatsCard.css
│   │   │   ├── PodcastForm.jsx     # Add/Edit form with validation
│   │   │   ├── PodcastForm.css
│   │   │   ├── PodcastList.jsx     # Card grid with Edit/Delete
│   │   │   └── PodcastList.css
│   │   ├── App.jsx                 # Main app - state management
│   │   ├── App.css                 # Global styles + CSS variables
│   │   └── index.js
│   └── package.json
└── README.md
```

---

## 🚀 How to Run

### Prerequisites
- XAMPP or WAMP installed (Apache + MySQL + PHP)
- Node.js v16+

### Step 1 – Setup Database
1. Start XAMPP → Start **Apache** and **MySQL**
2. Open **phpMyAdmin** → http://localhost/phpmyadmin
3. Click **Import** → Choose `database/schema.sql` → Click **Go**
4. Database `hw_podcast_db` with 12 sample records will be created 

### Step 2 – Configure Backend
Open `backend/config.php` and update if needed:
```php
define('DB_USER',     'root');   // your MySQL username
define('DB_PASSWORD', '');       // your MySQL password
```

### Step 3 – Place Backend in XAMPP
Copy the entire `hw-podcast-admin/` folder to:
```
C:/xampp/htdocs/hw-podcast-admin/
```

### Step 4 – Run React Frontend
```bash
cd frontend
npm install
npm start
```
App opens at **http://localhost:3000** ✅

---

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| `react` | ^18.2.0 | UI library |
| `react-dom` | ^18.2.0 | DOM rendering |
| `react-scripts` | 5.0.1 | CRA build tool |
| PHP | 7.4+ | Backend REST API |
| MySQL | 5.7+ | Database |

**External:**
- Google Fonts: `Nunito`

---

## 🎨 Color Palette (Same as Task 1)

| Purpose | Color | Hex |
|---|---|---|
| Primary | Sage Green | `#7CB342` |
| Secondary | Teal | `#26A69A` |
| Background | Soft White | `#F8FAF8` |
| Card | White | `#FFFFFF` |
| Border | Light Gray | `#E5E7EB` |
| Text | Dark Gray | `#333333` |
| Danger | Red | `#EF4444` |

---

## ✅ Features Implemented

### CRUD Operations
- ➕ **Add Podcast** – Form with all fields, posts to MySQL via PHP API
- 👁️ **View Podcasts** – Responsive 3-col card grid, loads from DB
- ✏️ **Edit Podcast** – Click Edit on any card → form pre-fills → Update
- 🗑️ **Delete Podcast** – Confirm dialog before deletion

### Form Validation (with Regex)
| Field | Regex / Rule |
|---|---|
| Title | `/^[a-zA-Z0-9\s\-&'\.]{3,255}$/` |
| Description | Min 10 characters |
| Thumbnail URL | `/^https?:\/\/[^\s$.?#].[^\s]*$/` |
| File URL | `/^https?:\/\/[^\s$.?#].[^\s]*$/` |
| Category | `/^[a-zA-Z\s'\-]{2,100}$/` |

### Additional Features
1. **Stats Card** – Live total podcast count (updates on add/delete)
2. **Inline Error Messages** – Field-level validation feedback
3. **Delete Confirmation** – Yes/No inline confirm before delete
4. **Auto-scroll to form** – On Edit click, scrolls to top
5. **Responsive Design** – Mobile/Tablet/Desktop
6. **Hover Animations** – Card lift + image zoom
7. **Error Fallback** – Default image if thumbnail URL fails
8. **View All** – Shows 9 cards first, expand to all

---

## 🗄️ Database Schema

```sql
CREATE TABLE podcasts (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  thumbnail   VARCHAR(500),
  file_url    VARCHAR(500),
  category    VARCHAR(100) DEFAULT 'General',
  date_added  DATE NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

## 🔌 API Endpoints

| Method | URL | Action |
|---|---|---|
| GET | `/podcasts.php` | Fetch all podcasts |
| GET | `/podcasts.php?id=1` | Fetch single podcast |
| POST | `/podcasts.php` | Add new podcast |
| PUT | `/podcasts.php?id=1` | Update podcast |
| DELETE | `/podcasts.php?id=1` | Delete podcast |

---

*Built by Arjun | Pre-placement Task 2 – Image Creative Education*
*Theme: VitaWell Health & Wellness Podcast Admin Panel*

# TinyLink — URL Shortener (Next.js + Neon Postgres)

TinyLink is a simple and modern URL shortener similar to Bitly.  
It lets users create short links, view click stats, and manage URLs easily.

🔗 **Live Demo:** https://tiny-link-five.vercel.app  
📦 **GitHub Repo:** https://github.com/Ramsaikolnati/Tiny_Link

---

## 🚀 Features

- Shorten long URLs with optional **custom short codes**
- **302 Redirect** using `/:code`
- **Click tracking** and **last clicked timestamp**
- **Delete** links — deleted codes return **404**
- Clean dashboard UI to add, view, copy, and delete links
- Stats API to view link details
- Health check endpoint `/healthz`

---

## 🛠 Tech Stack

- **Next.js (Pages Router)**
- **React**
- **Tailwind CSS**
- **Neon PostgreSQL**
- **Vercel Deployment**

---


---

## 🔌 API Endpoints

### Create Link  
`POST /api/links`

### List Links  
`GET /api/links`

### Get Link Stats  
`GET /api/links/:code`

### Delete Link  
`DELETE /api/links/:code`

### Redirect  
`GET /:code` → 302 redirect or 404

### Health Check  
`GET /healthz`

---

## Environment Variables

DATABASE_URL=
NEXT_PUBLIC_BASE_URL=

## Deployment

Frontend + API hosted on Vercel
Database hosted on Neon PostgreSQL

## 🗄 Database Schema

```sql
CREATE TABLE links (
  code VARCHAR(8) PRIMARY KEY,
  target_url TEXT NOT NULL,
  clicks BIGINT DEFAULT 0,
  last_clicked TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);


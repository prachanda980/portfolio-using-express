# Portfolio & CV Website

A high-performance, cinematic Personal Portfolio and CV website built with **Node.js**, **Express**, **EJS**, and **Tailwind CSS**.

## 🚀 Features

*   **Cinematic UI**: "Spotlight" theme with a dark, immersive background and 3D text effects.
*   **Responsive Design**: Fully responsive layout optimized for all devices.
*   **Glassmorphism**: Premium glass-like cards and containers.
*   **Static Content**: Easy-to-manage content via JSON files (`src/data/`).
*   **Blog System**: Paginated blog section with "Read More" modal functionality.
*   **SEO Friendly**: Server-side rendered views.
*   **Vercel Ready**: Pre-configured for seamless deployment.

## 🛠️ Tech Stack

*   **Runtime**: Node.js
*   **Framework**: Express.js
*   **View Engine**: EJS
*   **Styling**: Tailwind CSS (CDN)
*   **Deployment**: Vercel

## 📂 Project Structure

```bash
├── src
│   ├── algorithms  # (Optional Algorithm logic)
│   ├── data        # JSON Content (Profile, Projects, Blog)
│   ├── public      # Static Assets (CSS, JS, Images)
│   ├── views       # EJS Templates
│   └── server.js   # Main Application Entry
├── vercel.json     # Vercel Configuration
└── package.json
```

## ⚡ Getting Started

### 1. Clone the repository
```bash
git clone git@github.com:prachanda980/portfolio-using-express.git
cd portfolio-using-express
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Locally
```bash
npm start
```
Visit `http://localhost:3000` to view the app.

## 📝 Configuration

### Updating Content
Edit the JSON files in `src/data/` to update your portfolio content:
*   `profile.json`: Personal info, skills, experience, visual links.
*   `projects.json`: List of projects.
*   `blog.json`: Blog posts.

## 🚀 Deployment (Vercel)

1.  Push your changes to GitHub.
2.  Import the project in Vercel.
3.  Vercel will automatically detect the configuration from `vercel.json` and deploy.
4.  Add your custom domain in Vercel Settings > Domains.

const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Set View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files if needed (e.g. for creating a public folder later)
// app.use(express.static('public')); 

// Helper to read data
const getData = () => {
    try {
        const rawData = fs.readFileSync(path.join(__dirname, 'data.json'));
        return JSON.parse(rawData);
    } catch (err) {
        console.error("Error reading data.json:", err);
        return null;
    }
};

app.get('/', (req, res) => {
    const data = getData();

    if (!data) {
        return res.status(500).send("Error loading data");
    }

    // Pagination Logic
    const page = parseInt(req.query.page) || 1;
    const limit = 3;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const totalBlogs = data.blogs.length;
    const totalPages = Math.ceil(totalBlogs / limit);

    const paginatedBlogs = data.blogs.slice(startIndex, endIndex);

    res.render('index', {
        profile: data.profile,
        experience: data.experience,
        projects: data.projects,
        skills: data.skills,
        blogs: paginatedBlogs,
        pagination: {
            currentPage: page,
            totalPages: totalPages,
            hasNext: endIndex < totalBlogs,
            hasPrev: startIndex > 0,
            nextPage: page + 1,
            prevPage: page - 1
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

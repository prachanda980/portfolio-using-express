const { readData } = require('../utils/json.helper');

const getCombinedData = () => {
    const profile = readData('profile.json');
    const projects = readData('projects.json');
    const blogs = readData('blog.json');
    const skills = profile ? profile.skills : {};
    const experience = profile ? profile.experience : [];

    return { profile, projects, blogs, skills, experience };
};

exports.getHome = (req, res) => {
    const data = getCombinedData();
    // Pagination for Home Page Blog Section
    const page = parseInt(req.query.page) || 1;
    const limit = 3;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const totalBlogs = data.blogs.length;

    const paginatedBlogs = data.blogs.slice(startIndex, endIndex);

    res.render('home', {
        ...data,
        blogs: paginatedBlogs,
        pagination: {
            currentPage: page,
            totalPages: Math.ceil(totalBlogs / limit),
            hasNext: endIndex < totalBlogs,
            hasPrev: startIndex > 0,
            nextPage: page + 1,
            prevPage: page - 1
        }
    });
};

exports.getAbout = (req, res) => {
    const data = getCombinedData();
    res.render('about', data);
};

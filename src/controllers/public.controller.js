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

exports.getBlogPost = (req, res) => {
    const data = getCombinedData();
    const slug = req.params.slug;
    const blog = data.blogs.find(b => b.slug === slug);

    if (!blog) {
        return res.status(404).render('404', {
            ...data,
            pageTitle: 'Page Not Found',
            metaDescription: 'The page you are looking for does not exist.'
        }); // Assuming a 404 view exists or we could redirect
    }

    res.render('blog-post', {
        ...data,
        blog: blog,
        pageTitle: `${blog.title} | ${data.profile.name}`,
        metaDescription: blog.excerpt,
        ogTitle: blog.title,
        ogDescription: blog.excerpt,
        ogType: 'article',
        ogUrl: `https://prachandaoli.com.np/blog/${blog.slug}`
    });
};

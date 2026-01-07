const fs = require('fs');
const path = require('path');

const readData = (filename) => {
    try {
        const filePath = path.join(process.cwd(), 'src', 'data', filename);
        if (fs.existsSync(filePath)) {
            const rawData = fs.readFileSync(filePath, 'utf8');
            return JSON.parse(rawData);
        }
        return null;
    } catch (err) {
        console.error(`Error reading ${filename}:`, err);
        return null;
    }
};

module.exports = { readData };

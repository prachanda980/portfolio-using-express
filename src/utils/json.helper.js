const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');

// Resolved from __dirname, not cwd, so it behaves the same locally, in tests and on Vercel.
const readData = (filename) => {
    try {
        const filePath = path.join(DATA_DIR, filename);
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (err) {
        console.error(`Error reading ${filename}:`, err.message);
        return null;
    }
};

const dataFilePath = (filename) => path.join(DATA_DIR, filename);

module.exports = { readData, dataFilePath };

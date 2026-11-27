const fs = require('node:fs');
const path = require('node:path');

function loadTestData(filename) {

    const filePath = path.join(
        __dirname, '..', 'test-data', filename
    );

    try {

        const data = JSON.parse(
            fs.readFileSync(filePath, 'utf8')
        );

        if (!Array.isArray(data)) {
            throw new Error('Du lieu test phai la Array');
        }

        return data;

    } catch (error) {

        throw new Error(
            `Khong doc duoc JSON test data ${filename}: ${error.message}`,
            { cause: error }
        );

    }
}

module.exports = { loadTestData };
const contactsPage = require('./contacts');

const sum = (a, b) => a + b;
const diff = (a, b) => a - b;

module.exports = Object.assign(sum, { diff, contactsPage });

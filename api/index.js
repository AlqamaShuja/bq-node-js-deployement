// api/index.js
const app = require("../server");
const serverless = require("serverless-http");

module.exports = app; // for local use
module.exports.handler = serverless(app);
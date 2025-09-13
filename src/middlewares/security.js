const helmet = require("helmet");
const xss = require("xss-clean");
const express = require("express");

const secureApp = express.Router();
secureApp.use(helmet());
secureApp.use(xss());

module.exports = secureApp;

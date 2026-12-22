"use strict";

const { createApp } = require("../server.js");

let app;
function getApp() {
  if (!app) app = createApp();
  return app;
}

module.exports = async (req, res) => {
  try {
    const instance = getApp();
    await instance.ready;
    instance.server.emit("request", req, res);
  } catch (err) {
    console.error("[VERCEL] Initialization error:", err && err.message);
    res.statusCode = 500;
    res.setHeader("content-type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: "server_error", message: "Service failed to initialize." }));
  }
};

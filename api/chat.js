import app from "../server.js";

export default function handler(req, res) {
  if (!req.url || req.url === "/" || req.url.startsWith("/api/chat.js")) {
    req.url = "/api/chat";
  }
  return app(req, res);
}
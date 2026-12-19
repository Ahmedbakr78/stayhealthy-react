// Minimal StayHealthy auth API (no external dependencies)
const http = require("http");

const users = []; // in-memory user store

const json = (res, code, body) => {
  res.writeHead(code, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
};

const server = http.createServer((req, res) => {
  let data = "";
  req.on("data", (chunk) => (data += chunk));
  req.on("end", () => {
    let body = {};
    try { body = data ? JSON.parse(data) : {}; } catch { /* ignore */ }

    if (req.method === "POST" && req.url === "/register") {
      const { name, email, phone, password } = body;
      if (!name || !email || !phone || !password) {
        return json(res, 400, { message: "All fields are required." });
      }
      if (users.some((u) => u.email === email)) {
        return json(res, 409, { message: "User already exists." });
      }
      users.push({ name, email, phone, password });
      return json(res, 201, { message: "User registered successfully.", user: { name, email, phone } });
    }

    if (req.method === "POST" && req.url === "/login") {
      const { email, password } = body;
      const user = users.find((u) => u.email === email && u.password === password);
      if (!user) return json(res, 401, { message: "Invalid email or password." });
      return json(res, 200, { message: "Login successful.", token: "demo-token-" + Date.now(), user: { name: user.name, email: user.email } });
    }

    json(res, 404, { message: "Not found" });
  });
});

server.listen(5000, () => console.log("StayHealthy API listening on http://localhost:5000"));

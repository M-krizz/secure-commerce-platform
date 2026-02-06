const fs = require("fs");
const https = require("https");
const path = require("path");
const next = require("next");

const port = parseInt(process.env.PORT || "3000", 10);
const dev = process.env.NODE_ENV !== "production";
const app = next({ dev, hostname: "localhost", port });
const handle = app.getRequestHandler();

const certPath =
  process.env.HTTPS_CERT_PATH ||
  path.join(__dirname, "certs", "localhost.pem");
const keyPath =
  process.env.HTTPS_KEY_PATH ||
  path.join(__dirname, "certs", "localhost-key.pem");

if (!fs.existsSync(certPath) || !fs.existsSync(keyPath)) {
  console.error("Missing HTTPS certs.");
  console.error("Expected:");
  console.error(`- ${certPath}`);
  console.error(`- ${keyPath}`);
  console.error("Generate with mkcert, then re-run.");
  process.exit(1);
}

const httpsOptions = {
  cert: fs.readFileSync(certPath),
  key: fs.readFileSync(keyPath),
};

app.prepare().then(() => {
  https
    .createServer(httpsOptions, (req, res) => handle(req, res))
    .listen(port, () => {
      console.log(`> HTTPS ready on https://localhost:${port}`);
    });
});

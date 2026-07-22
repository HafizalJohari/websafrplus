const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const OUT_DIR = path.join(__dirname, 'out');

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain',
};

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_TYPES[ext] || 'application/octet-stream';
}

function serveFile(filePath, res) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }

    const mimeType = getMimeType(filePath);
    res.writeHead(200, { 'Content-Type': mimeType });
    res.end(data);
  });
}

function findFile(urlPath) {
  // Remove query parameters
  const cleanPath = urlPath.split('?')[0];
  
  // Try direct file path
  let filePath = path.join(OUT_DIR, cleanPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    return filePath;
  }

  // Try with index.html for directories
  if (cleanPath.endsWith('/')) {
    filePath = path.join(OUT_DIR, cleanPath, 'index.html');
  } else {
    filePath = path.join(OUT_DIR, cleanPath, 'index.html');
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    return filePath;
  }

  // Try without trailing slash
  if (!cleanPath.endsWith('/')) {
    filePath = path.join(OUT_DIR, cleanPath + '/index.html');
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      return filePath;
    }
  }

  // Fallback to 404.html
  const notFoundPath = path.join(OUT_DIR, '404.html');
  if (fs.existsSync(notFoundPath)) {
    return notFoundPath;
  }

  return null;
}

const server = http.createServer((req, res) => {
  const urlPath = req.url || '/';
  const filePath = findFile(urlPath);

  if (filePath) {
    serveFile(filePath, res);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>404 Not Found</h1>');
  }
});

server.listen(PORT, () => {
  console.log(`✅ Static file server running on http://localhost:${PORT}`);
  console.log(`📁 Serving files from: ${OUT_DIR}`);
  console.log(`\n🌐 Open http://localhost:${PORT} in your browser`);
});










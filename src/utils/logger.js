const fs = require('fs');
const path = require('path');
const logFile = path.join(process.cwd(), 'logs', 'test.log');

function log(message) {
  const line = `[${new Date().toISOString()}] ${message}\n`;
  console.log(line.trim());
  fs.appendFileSync(logFile, line);
}

module.exports = { log };

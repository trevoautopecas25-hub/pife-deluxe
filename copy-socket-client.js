const fs = require('fs');
const path = require('path');
const source = path.join(__dirname, 'node_modules', 'socket.io-client', 'dist', 'socket.io.min.js');
const target = path.join(__dirname, 'www', 'socket.io.min.js');
if (fs.existsSync(source)) fs.copyFileSync(source, target);
else console.warn('socket.io-client ainda não instalado; execute npm install.');

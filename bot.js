const express = require('express');
const mineflayer = require('mineflayer');

const app = express();
const PORT = process.env.PORT || 3000;

// Render-i oyaq saxlamaq üçün sadə səhifə
app.get('/', (req, res) => {
  res.send('Bot 24/7 aktivdir!');
});

app.listen(PORT, () => {
  console.log(`Web server ${PORT} portunda işləyir.`);
});

const CONFIG = {
  host: 'de2.play2free.cc',
  port: 20221,
  username: 'Bot_247',
  version: false,
  staySeconds: 10,
  intervalMinutes: 2
};

let bot = null;

function connectBot() {
  if (bot) {
    try { bot.end(); } catch (e) {}
    bot = null;
  }

  console.log(`[${new Date().toLocaleTimeString()}] Qoşulur...`);

  bot = mineflayer.createBot({
    host: CONFIG.host,
    port: CONFIG.port,
    username: CONFIG.username,
    version: CONFIG.version
  });

  bot.on('login', () => {
    console.log(`[+] ${CONFIG.username} daxil oldu!`);
    setTimeout(() => {
      if (bot) {
        bot.end();
        bot = null;
      }
    }, CONFIG.staySeconds * 1000);
  });

  bot.on('kicked', (reason) => {
    console.log('[!] Kick:', reason);
    bot = null;
  });

  bot.on('error', (err) => {
    console.log('[x] Xəta:', err.message);
    bot = null;
  });
}

connectBot();
setInterval(connectBot, CONFIG.intervalMinutes * 60 * 1000);

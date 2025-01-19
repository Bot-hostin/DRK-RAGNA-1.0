//#ENJOY BRO😍
// Credit: 𝑫𝑹𝑲-𝑹𝑨𝑮𝑵𝑨 by      𝙎-𝙏𝞢𝞜
const fs = require("fs-extra");
if (fs.existsSync(".env"))
  require("dotenv").config({ path: __dirname + "/.env" });
global.audio = "";
global.video = "";
global.port = process.env.PORT;
global.appUrl = process.env.APP_URL || "";
global.email = "sandrk766@gmail.com";
global.location = "Port-au-Prince, Haiti";
global.mongodb = process.env.MONGODB_URL || "mongodb+srv://Rayan:<Emmanuel237>@cluster0.8twd0.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
global.allowJids = process.env.ALLOW_JID || "null";
global.blockJids = process.env.BLOCK_JID || "null"; 
global.DATABASE_URL = process.env.DATABASE_URL || "postgresql://testbot_2m27_user:Az7LOxZBevfQ7qiZ2aKDwQ4325uumm4v@dpg-crngb4o8fa8c738fs4b0-a.oregon-postgres.render.com/testbot_2m27";
global.timezone = process.env.TZ || process.env.TIME_ZONE || "America/Port-au-Prince";
global.github = process.env.GITHUB || "https://github.com/Bot-hostin/DRK-RAGNA-1.0";
global.gurl = process.env.GURL || "https://whatsapp.com/channel/0029Vakp0UnICVfe3I2Fe72w";
global.website = process.env.GURL || "https://whatsapp.com/channel/0029Vakp0UnICVfe3I2Fe72w";
global.THUMB_IMAGE = process.env.THUMB_IMAGE || process.env.IMAGE || "https://i.imgur.com/vRR63CN.jpeg,https://i.imgur.com/ovCfp9J.jpeg,https://i.imgur.com/edzo5dj.jpeg";
global.devs = "https://wa.me/50931461936 , https://wa.me/50931461936";
global.sudo = process.env.SUDO || "50931461936";
global.owner = process.env.OWNER_NUMBER || "923180659844";
global.style = process.env.STYLE || "3";
global.gdbye = process.env.GOODBYE || "false";
global.wlcm = process.env.WELCOME || "true";
global.warncount = process.env.WARN_COUNT || 3;
global.disablepm = process.env.DISABLE_PM || "false";
global.disablegroup = process.env.DISABLE_GROUPS || "false",
global.MsgsInLog = process.env.MSGS_IN_LOG || "false";
global.userImages = process.env.USER_IMAGES || "https://i.imgur.com/yBSoUuw.jpeg,https://i.imgur.com/XrUDzUl.jpeg,https://i.imgur.com/edjZiEx.jpeg,https://i.imgur.com/cdS2R7I.jpeg,https://i.imgur.com/u9FxdwH.jpeg,https://i.imgur.com/HEFIrto.jpeg,https://i.imgur.com/Fc0gIpE.jpeg,https://i.imgur.com/iaJtsma.jpeg,https://i.imgur.com/17yE9Uy.jpeg,https://i.imgur.com/ERGVvpZ.png"
global.waPresence = process.env.WAPRESENCE || " ";
global.readcmds = process.env.READ_COMMAND || "true";
global.readmessage = process.env.READ_MESSAGE || "false";
global.readmessagefrom = process.env.READ_MESSAGE_FROM || "";
global.read_status = process.env.AUTO_READ_STATUS || "true";
global.save_status = process.env.AUTO_SAVE_STATUS || "false";
global.save_status_from = process.env.SAVE_STATUS_FROM || "";
global.read_status_from = process.env.READ_STATUS_FROM || "";

global.api_smd = "https://drk-tech-2.onrender.com/;
global.scan = "https://drk-tech-2.onrender.com/";

global.SESSION_ID =
  process.env.SESSION_ID ||
  "{"noiseKey":{"private":{"type":"Buffer","data":"ULHGBV+T1+DrRHPvfpWhdwr7iKgpzOQTNPbF4hCF5lA="},"public":{"type":"Buffer","data":"KdYF/xjTg/lU/6q2HRfGLF89byae63OurfUtTADuxSU="}},"pairingEphemeralKeyPair":{"private":{"type":"Buffer","data":"COq6mVyWIp9Ql4GJ9XIMXflshrDVXjPT9W3HQDmjkEw="},"public":{"type":"Buffer","data":"UXppUedfROL59gS2BDrIovSoHfXcOUg9MAxVnypXdk4="}},"signedIdentityKey":{"private":{"type":"Buffer","data":"cEnTTV4z/Oz9sKGGJQehCqXVYlJKVzxFx186GIkb7mU="},"public":{"type":"Buffer","data":"S/S8aMj5JujGqIC9VWcPPuXmiOwok72qWCx+3i0wp20="}},"signedPreKey":{"keyPair":{"private":{"type":"Buffer","data":"gI8a1RZnxNd7oUjuuSpXp+LT8NOe6lii8wFtfY8A9Uo="},"public":{"type":"Buffer","data":"3bOYRD0XPfmWPDJ9U3ciJp+wEalOoEo9FLYAyP/wU3k="}},"signature":{"type":"Buffer","data":"jzJm7t8rm7721ijrHC8zIuBu6CsmyorFORpzvZ97ncn+upVN/w7uBEBZ10S9+TTIYDW/zmfYiB0fN5hzSYDCBA=="},"keyId":1},"registrationId":137,"advSecretKey":"VMRPZxJKmspoP6Z6UJkvlSmTgCgiJ1bi3IZqfsFuZqQ=","processedHistoryMessages":[],"nextPreKeyId":31,"firstUnuploadedPreKeyId":31,"accountSyncCounter":0,"accountSettings":{"unarchiveChats":false},"deviceId":"9tRFdHGkQFO8qge6WOaquQ","phoneId":"f38ca601-e3aa-4786-ab18-bd24053bd530","identityId":{"type":"Buffer","data":"FuiJdYmAAjkV9QrLw3R58yalypI="},"registered":true,"backupToken":{"type":"Buffer","data":"oAxWLQMBM5YJnuFbkp1sQye6NWw="},"registration":{},"pairingCode":"3BKZZT12","me":{"id":"923180659844:50@s.whatsapp.net","lid":"237052633317611:50@lid"},"account":{"details":"CPrAgdEFEJyatLwGGAEgACgA","accountSignatureKey":"HUWsqSHVzA9zOnusbzJ8a7iJdB2+N6tpx/Ehx9auG3w=","accountSignature":"aIuZ1yQAo8GCy+iQ/wfrLxDt4y2ckE/DvpZeVk2+pTHvoOcHWuaVsvz6nWkbAqBRD7LlKdYJX3mwt3zgvf2mCQ==","deviceSignature":"RiXcNQa/Y9sl4sfCXdvYuLqJYjDy7EpuRr2tZ7N9V88BP1HFKJfkvWqglP2mi2OAnezYifFdWyoeBeqfVNceBg=="},"signalIdentities":[{"identifier":{"name":"923180659844:50@s.whatsapp.net","deviceId":0},"identifierKey":{"type":"Buffer","data":"BR1FrKkh1cwPczp7rG8yfGu4iXQdvjeracfxIcfWrht8"}}],"platform":"android","lastAccountSyncTimestamp":1737297184,"myAppStateKeyId":"AAAAANxM"}"
module.exports = {
  menu: process.env.MENU || "1",
  HANDLERS: process.env.PREFIX || ".",
  BRANCH: process.env.BRANCH || "main",
  VERSION: process.env.VERSION || "1.0.0",
  caption: process.env.CAPTION || "`BRAND PRODUCT OF 𝑫𝑹𝑲-𝑹𝑨𝑮𝑵𝑨`",
  author: process.env.PACK_AUTHER || " 𝙎-𝙏𝞢𝞜",
  packname: process.env.PACK_NAME || "𝑫𝑹𝑲-𝑹𝑨𝑮𝑵𝑨",
  botname: process.env.BOT_NAME || "ST┘𝑫𝑹𝑲-𝑹𝑨𝑮𝑵𝑨𖤐",
  ownername: process.env.OWNER_NAME || "🌹⃟⃢👑 ĐÆ𝚪𝐊༒𝙎-𝙏𝞢𝞜🌹⃟⃢👑",
  errorChat: process.env.ERROR_CHAT || "",
  KOYEB_API: process.env.KOYEB_API || "false",
  REMOVE_BG_KEY: process.env.REMOVE_BG_KEY || "tCxobE1FqJgfbDZgsYQNHBFB",
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || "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",
  HEROKU_API_KEY: process.env.HEROKU_API_KEY || "",
  HEROKU_APP_NAME: process.env.HEROKU_APP_NAME || "",
  antilink_values: process.env.ANTILINK_VALUES || "all",
  HEROKU: process.env.HEROKU_APP_NAME && process.env.HEROKU_API_KEY,
  aitts_Voice_Id: process.env.AITTS_ID || "37",
  ELEVENLAB_API_KEY: process.env.ELEVENLAB_API_KEY || "...d336",
  WORKTYPE: process.env.WORKTYPE || process.env.MODE || "public",
  LANG: (process.env.THEME || "STEN").toUpperCase(),
};
global.rank = "updated";
global.isMongodb = false;
let file = require.resolve(__filename);
fs.watchFile(file, () => {
  fs.unwatchFile(file);
  console.log(`Update'${__filename}'`);
  delete require.cache[file];
  require(file);
}); 

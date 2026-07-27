const axios = require("axios");

const TOKEN = process.env.BOT_TOKEN;

async function test() {
  let r = await axios.get(`https://api.telegram.org/bot${TOKEN}/getMe`);
  console.log(r.data);
}

test();

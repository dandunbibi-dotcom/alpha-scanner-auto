const axios = require("axios");

const TOKEN = process.env.BOT_TOKEN;

async function test() {
  const res = await axios.get(
    `https://api.telegram.org/bot${TOKEN}/getUpdates`
  );

  console.log(JSON.stringify(res.data, null, 2));
}

test();

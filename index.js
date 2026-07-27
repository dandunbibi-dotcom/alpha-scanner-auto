const axios = require("axios");

const TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

async function send() {

  let r = await axios.post(
    `https://api.telegram.org/bot${TOKEN}/sendMessage`,
    {
      chat_id: CHAT_ID,
      text: "✅ GitHub Actions Connected!"
    }
  );

  console.log(r.data);

}

send();

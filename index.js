const axios = require("axios");

const TOKEN = process.env.BOT_TOKEN;

axios.post(
`https://api.telegram.org/bot${TOKEN}/sendMessage`,
{
chat_id: 8958165713,
text: "test"
}
)
.then(r => console.log(r.data))
.catch(e => console.log(e.response.data));

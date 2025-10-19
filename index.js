// HINTS:
// 1. Import express and axios

// 2. Create an express app and set the port number.

// 3. Use the public folder for static files.

// 4. When the user goes to the home page it should render the index.ejs file.

// 5. Use axios to get a random secret and pass it to index.ejs to display the
// secret and the username of the secret.

// 6. Listen on your predefined port and start the server.


import express from "express";
import axios from "axios";

const app = express();
const API_URL = "https://secrets-api.appbrewery.com";

app.use(express.static("public"));

app.get("/", async (req, res) => {
    try{
        const response = await axios.get(API_URL + "/random");
        const api_secret = response.data.secret;
        const username = response.data.username;
        res.render("index.ejs", {secret: api_secret, user: username});
    } catch(error) {
        res.status(404).send(error.message);
    }
});

app.listen(3000, (req, res) => {
    console.log("Server running on port: 3000");
})
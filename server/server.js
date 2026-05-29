const express = require("express");
const { getJson } = require("serpapi");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());

app.get("/tripadvisor", async (req, res) => {
  try {
    const response = await getJson({
      engine: "tripadvisor",   //  CAMBIO CLAVE
      q: req.query.q,
      api_key: process.env.API_KEY
    });

    // mira esto en consola
    console.log(response.places);
    res.json(response.places);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error consultando SerpApi" });
  }
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
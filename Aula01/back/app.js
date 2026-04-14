import express from "express";
import "dotenv/config";
import cors from "cors";
import db from "./src/config/db.js";

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(
    cors(
        {
            origin: process.env.API_URL_FRONT
        }
    )
)

app.get("/", (req, res) => {
    res.status(200).json({ msg: "hello World!" });
});

app.get("/teste", async (req, res) => {
    const resultado = await db.query("SELECT * from produtos");
    res.json({ msg: resultado });
})

app.listen(PORT, () => {
    console.log(`Aplicação rodando em http://localhost:${PORT}`);
});
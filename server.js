import express from "express";
import cors from "cors";
import router from "./routes/index.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", router);

app.get("/", (req,res)=> res.json({status:"API v9looser.fun online"}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log("API rodando na porta " + PORT));

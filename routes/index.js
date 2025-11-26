import express from "express";
import axios from "axios";

const router = express.Router();

router.get("/status", (req,res)=>{
    res.json({ok:true, message:"API v9looser.fun funcionando"});
});

router.get("/discord/:id", async (req,res)=>{
    try {
        const {id} = req.params;
        const r = await axios.get(`https://api.lanyard.rest/v1/users/${id}`);
        res.json(r.data);
    } catch(e){
        res.status(500).json({error:"Erro ao buscar perfil Discord"});
    }
});

export default router;

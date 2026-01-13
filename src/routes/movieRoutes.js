import express from "express";

const router = express.Router();

router.get("/hello", (req, res)=>{
    res.json({Message:"Hello World"});
});

export default router;

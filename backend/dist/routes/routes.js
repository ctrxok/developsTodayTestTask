import { Router } from "express";
const router = Router();
router.get("/", (req, res) => {
    res.send("API is working");
    console.log(req);
});
export default router;

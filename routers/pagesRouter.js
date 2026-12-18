import { Router } from "express";
import path from "path";
import { fileURLToPath } from "url";

const router = Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

router.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "..", "public", "pages", "index.html"));
    
});

export default router;

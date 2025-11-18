import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";

import { adminRouter } from "./routes/admin.js";
import { licenseRouter } from "./routes/license.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/admin", adminRouter);
app.use("/license", licenseRouter);

app.get("/", (req, res) => {
    res.send("AVIATOR CRACKER +V7 API IS RUNNING");
});

app.listen(process.env.PORT, () => {
    console.log("Server running on port", process.env.PORT);
});
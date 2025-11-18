import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../db.js";
import { generateLicenseKey } from "../utils/keygen.js";
import { sendLicenseEmail } from "../email.js";

export const adminRouter = express.Router();

// ------------------ ADMIN SIGNUP ------------------
adminRouter.post("/signup", async (req, res) => {
    const { email, password } = req.body;

    const existing = await pool.query("SELECT * FROM admins WHERE email=$1", [email]);
    if (existing.rows.length) return res.json({ error: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);

    await pool.query(
        "INSERT INTO admins (email, password, free_keys_remaining) VALUES ($1, $2, $3)",
        [email, hashed, 5]
    );

    return res.json({ success: true });
});

// ------------------ ADMIN LOGIN ------------------
adminRouter.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const admin = await pool.query("SELECT * FROM admins WHERE email=$1", [email]);
    if (!admin.rows.length) return res.json({ error: "Not found" });

    const match = await bcrypt.compare(password, admin.rows[0].password);
    if (!match) return res.json({ error: "Wrong password" });

    const token = jwt.sign({ id: admin.rows[0].id }, process.env.JWT_SECRET);

    res.json({ token });
});

// ------------------ GENERATE LICENSE KEY ------------------
adminRouter.post("/generate-key", async (req, res) => {
    const { adminId, email, type } = req.body;

    let price = 150;
    if (type === "bulk") price = 100;

    let license = generateLicenseKey();

    await pool.query(
        "INSERT INTO licenses (license_key, owner_email, admin_id, price) VALUES ($1,$2,$3,$4)",
        [license, email, adminId, price]
    );

    await sendLicenseEmail(email, license);

    res.json({ success: true, license });
});
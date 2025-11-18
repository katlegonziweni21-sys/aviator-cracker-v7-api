import express from "express";
import { pool } from "../db.js";
import { getDeviceHash } from "../utils/keygen.js";

export const licenseRouter = express.Router();

// ------------------ VALIDATE LICENSE ------------------
licenseRouter.post("/validate", async (req, res) => {
    const { licenseKey, deviceId } = req.body;

    const license = await pool.query(
        "SELECT * FROM licenses WHERE license_key=$1",
        [licenseKey]
    );

    if (!license.rows.length) return res.json({ valid: false });

    const deviceHash = getDeviceHash(deviceId);

    if (!license.rows[0].device_hash) {
        // First time use = bind device
        await pool.query(
            "UPDATE licenses SET device_hash=$1 WHERE license_key=$2",
            [deviceHash, licenseKey]
        );
        return res.json({ valid: true });
    }

    if (license.rows[0].device_hash !== deviceHash) {
        return res.json({ valid: false, error: "Key already used on another device" });
    }

    return res.json({ valid: true });
});
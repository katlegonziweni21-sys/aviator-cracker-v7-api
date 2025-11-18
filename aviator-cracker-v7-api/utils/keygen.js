import crypto from "crypto";

export function generateLicenseKey() {
    const pattern = "XXXX-XXXX-XXXX-XXXX-XXXX";
    return pattern.replace(/X/g, () => 
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*36)]
    );
}

export function getDeviceHash(deviceId) {
    return crypto.createHash("sha256").update(deviceId).digest("hex");
}
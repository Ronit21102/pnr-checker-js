import fetch from "node-fetch";
import CryptoJS from "crypto-js";
import readline from "readline";

// --- Encryption details ---
const key = CryptoJS.enc.Utf8.parse("8080808080808080"); // 16-byte key
const iv = CryptoJS.enc.Utf8.parse("8080808080808080"); // 16-byte IV

function encryptPNR(pnr) {
  const encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(pnr), key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  return encrypted.toString();
}

async function getPNRStatus(pnr) {
  const encryptedPNR = encryptPNR(pnr);

  const res = await fetch(
    "https://railways.easemytrip.com/Train/PnrchkStatus",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0",
      },
      body: JSON.stringify({ pnrNumber: encryptedPNR }),
    }
  );

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} - ${res.statusText}`);
  }

  return await res.json();
}

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter 10-digit PNR number: ", async (pnr) => {
  try {
    if (!/^\d{10}$/.test(pnr)) {
      console.error("Invalid PNR format. Please enter a 10-digit number.");
      rl.close();
      return;
    }

    const data = await getPNRStatus(pnr);

    console.log("\n===== PNR STATUS =====");
    console.log(JSON.stringify(data, null, 2));
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    rl.close();
  }
});



# 🛤️ PNR Checker JS

This project reverse engineers the **EaseMyTrip** PNR checking API to retrieve train booking details in **JSON format**.
It replicates the encryption logic used by EaseMyTrip to securely send PNR numbers and fetch the booking status.

---

## 📌 Features

* Reverse-engineered EaseMyTrip PNR API.
* AES encryption of PNR numbers before sending requests.
* Fetches real-time PNR status as JSON.
* CLI-based interface for quick checks.

---

## ⚙️ How It Works

1. **Reverse Engineering**

   * The EaseMyTrip frontend encrypts PNR numbers before sending them to the backend.
   * We analyzed the network requests & JavaScript encryption logic to replicate this in Node.js.

2. **Encryption**

   * Uses **AES-256-CBC** encryption with a fixed key and IV (same as EaseMyTrip’s frontend).
   * Encrypted payload is sent to their API endpoint.

3. **API Request**

   * Sends the encrypted PNR to the EaseMyTrip API.
   * Parses and displays the JSON response.

---

## 📂 Project Structure

```
pnr-checker-js/
│
├── index.js        # Main CLI script
├── encrypt.js      # AES encryption logic
├── package.json    # Dependencies & metadata
└── README.md       # Documentation
```

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Ronit21102/pnr-checker-js.git
cd pnr-checker-js
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Run the Script

```bash
node index.js
```

You’ll be prompted to enter your **PNR number**.

---

## 📜 Example Output

```
Enter PNR: 1234567890

{
  "trainName": "HOWRAH EXPRESS",
  "trainNumber": "12345",
  "boardingStation": "Kolkata",
  "destinationStation": "Delhi",
  "passengers": [
    {
      "name": "Passenger 1",
      "bookingStatus": "CNF",
      "currentStatus": "CNF"
    }
  ]
}
```

---

## ⚠️ Disclaimer

This project is for **educational and research purposes only**.
EaseMyTrip’s API is not public — use responsibly and avoid making excessive requests.

---

## 📄 License

MIT License © 2025 [Ronit Roushan](https://github.com/Ronit21102)



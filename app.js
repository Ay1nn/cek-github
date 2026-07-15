// 1. Load semua variabel dari file .env ke dalam process.env
require('dotenv').config();

// 2. Ambil variabel rahasia menggunakan process.env
const DB_USER = process.env.DB_USER;
const DB_PASSWORD = process.env.DB_PASSWORD;
const API_KEY = process.env.API_KEY;

function connectToDatabase() {
    console.log("=== SIMULASI KONEKSI DATABASE ===");
    if (DB_USER && DB_PASSWORD) {
        console.log(`[*] Menghubungkan sebagai user: ${DB_USER}`);
        console.log(`[*] Menggunakan password: ${DB_PASSWORD} (SANGAT RAHASIA!)`);
        console.log("[+] STATUS: Koneksi database berhasil!\n");
    } else {
        console.log("[-] ERROR: Gagal konek, DB_USER atau DB_PASSWORD kosong!\n");
    }
}

function callAiApi() {
    console.log("=== SIMULASI MEMANGGIL API ===");
    if (API_KEY) {
        // Sensor API key biar gak kelihatan full di log/terminal publik
        const sensoredKey = `${API_KEY.slice(0, 6)}xxxxxx${API_KEY.slice(-4)}`;
        console.log(`[*] Melakukan handshake dengan API Key: ${sensoredKey}`);
        console.log("[+] STATUS: Handshake sukses!\n");
    } else {
        console.log("[-] ERROR: Gagal, API_KEY tidak ditemukan!\n");
    }
}

// Jalankan simulasi backend
connectToDatabase();
callAiApi();

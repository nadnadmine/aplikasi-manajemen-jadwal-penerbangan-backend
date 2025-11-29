// index.js
import express from "express";
import flightRoutes from "./routes/flightRoutes.js";

const app = express();
const PORT = 5000;

// Middleware untuk membaca JSON dari body request
app.use(express.json());

// Menggunakan Routes
app.use("/flights", flightRoutes);

// Root Endpoint
app.get("/", (req, res) => {
    res.send("Selamat datang di API Sistem Manajemen Jadwal Penerbangan");
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
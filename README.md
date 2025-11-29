# ✈️ Sistem Manajemen Jadwal Penerbangan (Flight API)

**Final Project Backend Development** **Nama:** Nadia Jasmine Aulia  
**NIM:** 2410511045  

Aplikasi Backend berbasis RESTful API untuk mengelola jadwal penerbangan. Aplikasi ini dikembangkan menggunakan **Node.js** dan **Express.js** dengan arsitektur **Modular (Controller-Service-Route)** untuk memisahkan logika bisnis dari penanganan HTTP request.

---

## 🌟 Fitur Utama

1.  **CRUD Lengkap**: Create, Read, Update, Delete data penerbangan.
2.  **Pencarian & Filter (Query Params)**:
    * Cari berdasarkan Kota Tujuan (`?search=Bali`).
    * Filter berdasarkan Maskapai (`?airline=Garuda`).
3.  **Pengurutan Data (Sorting)**:
    * Urutkan berdasarkan Harga Termurah/Termahal.
    * Urutkan berdasarkan Waktu Keberangkatan.
4.  **Sistem Booking Tiket**: Mengurangi jumlah ketersediaan kursi (`availableSeats`) secara otomatis saat endpoint booking dipanggil.
5.  **Persistensi Data**: Semua data tersimpan aman dalam file JSON (`data/flights.json`).

---

## 📂 Struktur Folder (Modular Architecture)

Project ini menggunakan struktur yang rapi dan *scalable*:

```text
/flight-api
├── controllers/      # Menangani Request & Response (HTTP Layer)
│   └── flightController.js
├── services/         # Logika Bisnis & Manipulasi Data (Business Layer)
│   └── flightService.js
├── routes/           # Definisi Endpoint URL
│   └── flightRoutes.js
├── data/             # Database JSON
│   └── flights.json
├── index.js          # Entry Point Server
└── package.json
// controllers/flightController.js
import * as flightService from "../services/flightService.js";

// GET ALL & FILTER & SORT
export const getFlights = (req, res) => {
    try {
        // Mengirim semua query params (airline, search, sortBy, order) ke service
        const data = flightService.getAllFlightsService(req.query);
        res.status(200).json({
            status: "success",
            total: data.length,
            data: data
        });
    } catch (error) {
        console.error("ERROR di getFlights:", error); 
        res.status(500).json({ message: "Internal Server Error: " + error.message });
    }
};

// GET ONE
export const getFlightByCode = (req, res) => {
    try {
        const flight = flightService.getFlightByIdService(req.params.id);
        if (!flight) return res.status(404).json({ message: "Penerbangan tidak ditemukan" });

        res.status(200).json({ status: "success", data: flight });
    } catch (error) {
        console.error("ERROR di getFlightByCode:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

// CREATE
export const createFlight = (req, res) => {
    try {
        const { airline, destination, departureTime, price, availableSeats } = req.body;
        
        // Validasi Wajib
        if (!airline || !destination || !departureTime) {
            return res.status(400).json({ message: "Data airline, destination, dan departureTime wajib diisi" });
        }

        const newFlight = flightService.createFlightService(req.body);
        res.status(201).json({ status: "success", message: "Created", data: newFlight });
    } catch (error) {
        res.status(500).json({ message: "Gagal membuat data" });
    }
};

// UPDATE
export const updateFlight = (req, res) => {
    try {
        const updated = flightService.updateFlightService(req.params.id, req.body);
        if (!updated) return res.status(404).json({ message: "Penerbangan tidak ditemukan" });

        res.status(200).json({ status: "success", message: "Updated", data: updated });
    } catch (error) {
        res.status(500).json({ message: "Gagal update data" });
    }
};

// DELETE
export const deleteFlight = (req, res) => {
    try {
        const deleted = flightService.deleteFlightService(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Penerbangan tidak ditemukan" });

        res.status(200).json({ message: "Deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Gagal menghapus data" });
    }
};

// BOOKING 
export const bookFlight = (req, res) => {
    try {
        const result = flightService.bookFlightService(req.params.id);

        if (!result.success) {
            return res.status(result.status).json({ message: result.message });
        }

        res.status(200).json({
            status: "success",
            message: result.message,
            remainingSeats: result.data.availableSeats
        });
    } catch (error) {
        res.status(500).json({ message: "Booking Error" });
    }
};
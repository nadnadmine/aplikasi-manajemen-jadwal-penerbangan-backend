// routes/flightRoutes.js
import express from "express";
import { 
    getFlights, 
    getFlightByCode, 
    createFlight, 
    updateFlight, 
    deleteFlight,
    bookFlight 
} from "../controllers/flightController.js";

const router = express.Router();

router.get("/", getFlights);
router.get("/:id", getFlightByCode);
router.post("/", createFlight);
router.put("/:id", updateFlight);
router.delete("/:id", deleteFlight);

// Route Khusus untuk Booking
// POST /flights/:id/book
router.post("/:id/book", bookFlight);

export default router;
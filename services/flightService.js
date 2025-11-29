import fs from "fs";

const DATA_FILE = "./data/flights.json";

const loadData = () => {
    try {
        if (!fs.existsSync(DATA_FILE)) return [];
        const data = fs.readFileSync(DATA_FILE, 'utf-8');
        return data.trim() === "" ? [] : JSON.parse(data);
    } catch (error) {
        console.error("Error loadData:", error);
        return [];
    }
};

const saveData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// --- FUNGSI UTAMA ---

// 1. GET ALL
export const getAllFlightsService = (queryParams) => {
    let flights = loadData();
    const { airline, search, sortBy, order } = queryParams;

    if (airline) {
        flights = flights.filter(f => 
            f.airline.toLowerCase().includes(airline.toLowerCase())
        );
    }

    if (search) {
        flights = flights.filter(f => 
            f.destination.toLowerCase().includes(search.toLowerCase())
        );
    }

    if (sortBy === 'price') {
        flights.sort((a, b) => order === 'desc' ? b.price - a.price : a.price - b.price);
    }

    return flights;
};

// 2. GET BY ID
export const getFlightByIdService = (id) => {
    const flights = loadData();
    return flights.find(f => f.flightCode === id);
};

// 3. CREATE
export const createFlightService = (newFlight) => {
    const flights = loadData();
    
    // Auto generate code
    if (!newFlight.flightCode) {
        const prefix = newFlight.airline ? newFlight.airline.substring(0, 2).toUpperCase() : "FL";
        newFlight.flightCode = `${prefix}-${Date.now().toString().slice(-4)}`;
    }
    
    // Default values
    newFlight.price = newFlight.price || 1000000;
    newFlight.availableSeats = newFlight.availableSeats || 50;

    flights.push(newFlight);
    saveData(flights);
    return newFlight;
};

// 4. UPDATE
export const updateFlightService = (id, updatedData) => {
    const flights = loadData();
    const index = flights.findIndex(f => f.flightCode === id);
    if (index === -1) return null;

    flights[index] = { ...flights[index], ...updatedData };
    saveData(flights);
    return flights[index];
};

// 5. DELETE
export const deleteFlightService = (id) => {
    let flights = loadData();
    const initialLength = flights.length;
    flights = flights.filter(f => f.flightCode !== id);
    if (flights.length === initialLength) return false;

    saveData(flights);
    return true;
};

// 6. BOOKING
export const bookFlightService = (id) => {
    const flights = loadData();
    const index = flights.findIndex(f => f.flightCode === id);

    if (index === -1) return { success: false, status: 404, message: "Penerbangan tidak ditemukan" };

    const flight = flights[index];
    if (flight.availableSeats <= 0) return { success: false, status: 400, message: "Penuh" };

    flight.availableSeats -= 1;
    flights[index] = flight;
    saveData(flights);
    
    return { success: true, status: 200, message: "Booking Berhasil", data: flight };
};
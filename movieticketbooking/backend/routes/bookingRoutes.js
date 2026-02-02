const express = require("express");
const bookings = require("../data/bookings");

const router = express.Router();
let bookingIdCounter = 1;

router.post("/", (req, res) => {
    const { movieId, movieTitle, seats, totalPrice, customerName, email } = req.body;
    
    const booking = {
        id: bookingIdCounter++,
        movieId,
        movieTitle,
        seats,
        totalPrice,
        customerName,
        email,
        bookingDate: new Date().toISOString()
    };
    
    bookings.push(booking);
    res.status(201).json(booking);
});

router.get("/", (req, res) => {
    res.json(bookings);
});

module.exports = router;
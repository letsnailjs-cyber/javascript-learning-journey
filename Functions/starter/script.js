'use strict';


const bookings = []

const createBooking = function (flightNum, numPassengers=1, price=100*numPassengers) {

    // numPassengers = numPassengers || 1
    // numPassengers ||=  1
    // price ||=  200
    
    const booking = {
        flightNum,
        numPassengers,
        price
    }

    console.log(booking);
    bookings.push(booking)
    
}

createBooking("LH1234")
createBooking("LH1234", 20)

// Skip a parameter 
createBooking("Lh1234", undefined , 12)

const EventEmitter = require("events");


class HotelEmitter extends EventEmitter {}
const hotelEvents = new HotelEmitter();


hotelEvents.on("newListener", (event, listener) => {
  console.log(`🆕 New listener added for event: ${event}`);
});


hotelEvents.once("booking", (customer) => {
  console.log(`✅ One-time booking confirmed for ${customer}`);
});


hotelEvents.on("booking", (customer) => {
  console.log(`Booking event fired again for ${customer}`);
});

hotelEvents.on("checkin", (name) => {
  console.log(`${name} checked in.`);
});

hotelEvents.on("checkout", (name) => {
  console.log(`${name} checked out.`);
});

module.exports = hotelEvents;
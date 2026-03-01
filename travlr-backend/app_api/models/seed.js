const mongoose = require('mongoose');

// USE YOUR PROJECT'S DB CONNECTION
require('./db');

// LOAD MODEL
require('./trips');
const Trip = mongoose.model('trips');

// LOAD DATA
const tripsData = require('./trips.json');

// SEED FUNCTION
const seedTrips = async () => {
  try {
    await Trip.deleteMany({});
    await Trip.insertMany(tripsData);
    console.log('Database seeded successfully');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

seedTrips();
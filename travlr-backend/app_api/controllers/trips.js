const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// GET all trips
module.exports.tripsList = function(req, res) {
  Trip.find().exec((err, trips) => {
    if (err) return res.status(500).json(err);
    res.status(200).json(trips);
  });
};

// GET trip by code
module.exports.tripsFindByCode = function(req, res) {
  Trip.findOne({ code: req.params.tripCode }).exec((err, trip) => {
    if (err) return res.status(500).json(err);
    if (!trip) return res.status(404).json({ message: 'Trip not found' });
    res.status(200).json(trip);
  });
};

// ADD trip
module.exports.tripsAddTrip = function(req, res) {
  Trip.create(req.body, (err, trip) => {
    if (err) return res.status(400).json(err);
    res.status(201).json(trip);
  });
};

// UPDATE trip
module.exports.tripsUpdateTrip = function(req, res) {
  Trip.findOneAndUpdate(
    { code: req.params.tripCode },
    req.body,
    { new: true }
  ).exec((err, trip) => {
    if (err) return res.status(400).json(err);
    if (!trip) return res.status(404).json({ message: 'Trip not found' });
    res.status(200).json(trip);
  });
};

// DELETE trip
module.exports.tripsDeleteTrip = function(req, res) {
  Trip.findOneAndDelete({ code: req.params.tripCode }).exec((err, trip) => {
    if (err) return res.status(400).json(err);
    if (!trip) return res.status(404).json({ message: 'Trip not found' });
    res.status(204).json(null);
  });
};
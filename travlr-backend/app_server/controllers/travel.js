const axios = require('axios');

const apiOptions = {
  server: 'http://localhost:3000'
};

const homelist = async (req, res) => {
  try {
    const response = await axios.get(`${apiOptions.server}/api/trips`);
    res.render('travel-list', { trips: response.data });
  } catch (err) {
    res.render('error', { message: 'Error fetching trips' });
  }
};

const tripDetail = async (req, res) => {
  try {
    const response = await axios.get(`${apiOptions.server}/api/trips/${req.params.tripCode}`);
    res.render('travel-detail', { trip: response.data });
  } catch (err) {
    res.render('error', { message: 'Trip not found' });
  }
};

module.exports = {
  homelist,
  tripDetail
};
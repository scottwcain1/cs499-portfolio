const mongoose = require('mongoose');
const User = require('./models/user');

mongoose.connect('mongodb://localhost/travlr', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const db = mongoose.connection;

db.on('error', console.error.bind(console, 'MongoDB connection error:'));

db.once('open', async () => {
  console.log('Connected to MongoDB');

  try {
    const user = new User();
    user.email = 'admin@example.com';
    user.setPassword('admin');

    await user.save();
    console.log('Admin user created');
  } catch (err) {
    console.error(err);
  } finally {
    mongoose.connection.close();
  }
});
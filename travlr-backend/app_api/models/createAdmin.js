const mongoose = require('mongoose');
require('./db');
require('./user');

const User = mongoose.model('User');

const run = async () => {
  try {
    const user = new User({
      name: 'Admin',
      email: 'admin@example.com'
    });

    user.setPassword('admin123');

    await user.save();
    console.log('Admin user created');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
const UserModel = require("../models/userModel");

// Get all users
exports.getUsers = (req, res) => {
  const users = UserModel.getAllUsers();
  res.json(users);
};

// Add a new user
exports.createUser = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email required" });
  }

  const newUser = { id: Date.now(), name, email };
  UserModel.addUser(newUser);
  res.status(201).json(newUser);
};

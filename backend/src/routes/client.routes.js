const express = require('express');
const Client = require('../models/Client');

const router = express.Router();

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

router.get('/', asyncHandler(async (req, res) => {
  const clients = await Client.find().sort({ nombre: 1 });
  res.json(clients);
}));

router.post('/', asyncHandler(async (req, res) => {
  const client = await Client.create(req.body);
  res.status(201).json(client);
}));

module.exports = router;
// Import Prisma Client dari folder generated
const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();

// CREATE (POST)
exports.create = async (req, res) => {
  try {
    const data = await prisma.Buyers.create({
      data: {
        phone: req.body.phone,
        username: req.body.username,
        activation_code: req.body.activation_code,
        expired: new Date(req.body.expired),
      },
    });
    res.status(201).json(data);
  } catch (error) {
    console.error('Error creating buyer:', error);
    res.status(500).json({ error: error.message });
  }
};

// READ ALL (GET)
exports.findAll = async (req, res) => {
  try {
    const data = await prisma.Buyers.findMany({
      include: {
        orders: true,
        ratings: true,
      },
    });
    res.json(data);
  } catch (error) {
    console.error('Error fetching buyers:', error);
    res.status(500).json({ error: error.message });
  }
};

// READ ONE (GET by ID)
exports.findOne = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const data = await prisma.Buyers.findUnique({
      where: { id },
      include: {
        orders: true,
        ratings: true,
      },
    });
    if (!data) return res.status(404).json({ message: 'Buyer not found' });
    res.json(data);
  } catch (error) {
    console.error('Error fetching buyer:', error);
    res.status(500).json({ error: error.message });
  }
};

// UPDATE (PUT)
exports.update = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const data = await prisma.Buyers.update({
      where: { id },
      data: req.body,
    });
    res.json(data);
  } catch (error) {
    console.error('Error updating buyer:', error);
    res.status(500).json({ error: error.message });
  }
};

// DELETE (DELETE)
exports.remove = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.Buyers.delete({ where: { id } });
    res.json({ message: 'Buyer deleted successfully' });
  } catch (error) {
    console.error('Error deleting buyer:', error);
    res.status(500).json({ error: error.message });
  }
};

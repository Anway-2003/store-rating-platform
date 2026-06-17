const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

// 1. Get Dashboard Stats
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await prisma.user.count({ where: { role: { not: 'SYSTEM_ADMIN' } } });
    const totalStores = await prisma.store.count();
    const totalRatings = await prisma.rating.count();
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
};

// 2. Get All Users
const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      where: { role: { not: 'SYSTEM_ADMIN' } },
      select: { 
        id: true, name: true, email: true, address: true, role: true,
        stores: { include: { ratings: true } }
      }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
};

// 3. Add New User
const addUser = async (req, res) => {
  const { name, email, password, address, role } = req.body;
  try {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) return res.status(400).json({ message: 'Email already exists.' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await prisma.user.create({
      data: { name, email, password: hashedPassword, address, role },
    });
    res.status(201).json({ message: 'User created successfully', user: newUser });
  } catch (error) {
    res.status(500).json({ message: 'Error creating user', error: error.message });
  }
};

// 4. Update User
const updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email, address, role } = req.body;
  try {
    const updatedUser = await prisma.user.update({
      where: { id: parseInt(id) },
      data: { name, email, address, role }
    });
    res.json({ message: 'User updated successfully', user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: 'Error updating user', error: error.message });
  }
};

// 5. Delete User
const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.user.delete({ where: { id: parseInt(id) } });
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user', error: error.message });
  }
};

// 6. Add New Store
const addStore = async (req, res) => {
  const { name, email, address, ownerId } = req.body;
  try {
    const newStore = await prisma.store.create({
      data: { name, email, address, ownerId: parseInt(ownerId) },
    });
    res.status(201).json({ message: 'Store created successfully', store: newStore });
  } catch (error) {
    res.status(500).json({ message: 'Error creating store', error: error.message });
  }
};

// 7. Delete Store
const deleteStore = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.store.delete({ where: { id: parseInt(id) } });
    res.json({ message: 'Store deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting store', error: error.message });
  }
};

// 8. Get Recent Ratings for Dashboard
const getRecentRatings = async (req, res) => {
    try {
        const ratings = await prisma.rating.findMany({
            include: { user: true, store: true },
            orderBy: { id: 'desc' }
        });
        res.json(ratings);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching recent ratings', error: error.message });
    }
};

module.exports = { 
    getDashboardStats, 
    getAllUsers, 
    addUser, 
    updateUser, 
    deleteUser, 
    addStore, 
    deleteStore,
    getRecentRatings
};
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// 1. Normal User: Fetch all stores with search & average ratings
const getAllStores = async (req, res) => {
  const { name, address } = req.query;
  try {
    const stores = await prisma.store.findMany({
      where: {
        name: { contains: name || '', mode: 'insensitive' },
        address: { contains: address || '', mode: 'insensitive' },
      },
      include: {
        ratings: true, // Pull in ratings to calculate averages on the frontend
      }
    });
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stores', error: error.message });
  }
};

// 2. Normal User: Submit or Modify a Rating
const rateStore = async (req, res) => {
  const { storeId } = req.params;
  const { rating } = req.body;
  const userId = req.user.id; // Extracted from our JWT middleware!

  if (rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'Rating must be between 1 and 5' });
  }

  try {
    // Upsert means: Update if it exists, Insert if it doesn't. Perfect for our rules.
    const newRating = await prisma.rating.upsert({
      where: {
        userId_storeId: { userId: parseInt(userId), storeId: parseInt(storeId) }
      },
      update: { rating: parseInt(rating) },
      create: { userId: parseInt(userId), storeId: parseInt(storeId), rating: parseInt(rating) },
    });
    res.json({ message: 'Rating saved successfully', newRating });
  } catch (error) {
    res.status(500).json({ message: 'Error saving rating', error: error.message });
  }
};

// 3. Store Owner: Get Their Store's Rating Dashboard
const getOwnerDashboard = async (req, res) => {
  const ownerId = req.user.id;
  try {
    // Find the store belonging to this owner and include all users who rated it
    const store = await prisma.store.findFirst({
      where: { ownerId: parseInt(ownerId) },
      include: {
        ratings: {
          include: { user: { select: { name: true, email: true } } }
        }
      }
    });

    if (!store) return res.status(404).json({ message: 'No store found for this owner.' });
    
    res.json(store);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching owner dashboard', error: error.message });
  }
};

module.exports = { getAllStores, rateStore, getOwnerDashboard };
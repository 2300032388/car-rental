import Support from '../models/Support.js';

export const createSupport = async (req, res) => {
  try {
    const { userId, name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const support = new Support({
      userId,
      name,
      email,
      message,
      createdAt: new Date(),
    });

    await support.save();
    res.status(201).json(support);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getSupports = async (req, res) => {
  try {
    const supports = await Support.find().sort({ createdAt: -1 });
    res.status(200).json(supports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

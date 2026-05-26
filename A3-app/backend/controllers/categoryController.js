const supabase = require('../config/supabaseClient');

// Get all categories
const getCategories = async (req, res, next) => {
  try {
    // Return default categories
    const categories = [
      { id: 1, name: 'Food', color: '#FF6B6B', icon: '🍔' },
      { id: 2, name: 'Transport', color: '#4ECDC4', icon: '🚗' },
      { id: 3, name: 'Entertainment', color: '#FFE66D', icon: '🎬' },
      { id: 4, name: 'Utilities', color: '#95E1D3', icon: '💡' },
      { id: 5, name: 'Health', color: '#F38181', icon: '⚕️' },
      { id: 6, name: 'Shopping', color: '#AA96DA', icon: '🛍️' },
      { id: 7, name: 'Other', color: '#FCBAD3', icon: '📦' },
    ];

    res.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

// Create category
const createCategory = async (req, res, next) => {
  try {
    const { name, color, icon } = req.body;

    if (!name || !color) {
      return res.status(400).json({
        success: false,
        message: 'Name and color are required',
      });
    }

    const { data: category, error } = await supabase
      .from('categories')
      .insert([
        {
          name,
          color,
          icon,
          user_id: req.userId,
        },
      ])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({
      success: true,
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCategories,
  createCategory,
};

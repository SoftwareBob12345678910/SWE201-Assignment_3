const supabase = require('../config/supabaseClient');

// Get all expenses
const getExpenses = async (req, res, next) => {
  try {
    const { data: expenses, error } = await supabase
      .from('expenses')
      .select('*')
      .eq('user_id', req.userId)
      .order('date', { ascending: false });

    if (error) throw error;

    res.json({
      success: true,
      data: expenses || [],
    });
  } catch (error) {
    next(error);
  }
};

// Get expense by ID
const getExpenseById = async (req, res, next) => {
  try {
    const { data: expense, error } = await supabase
      .from('expenses')
      .select('*')
      .eq('id', req.params.id)
      .eq('user_id', req.userId)
      .single();

    if (error || !expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      });
    }

    res.json({
      success: true,
      data: expense,
    });
  } catch (error) {
    next(error);
  }
};

// Create expense
const createExpense = async (req, res, next) => {
  try {
    const { title, amount, categoryId, categoryName, date, note, paymentMethod } = req.body;

    // Validation
    if (!title || !amount || !categoryId || !categoryName || !date || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be provided',
      });
    }

    if (amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Amount must be greater than 0',
      });
    }

    // Create expense
    const { data: expense, error } = await supabase
      .from('expenses')
      .insert([
        {
          title,
          amount,
          category_id: categoryId,
          category_name: categoryName,
          date: new Date(date).toISOString(),
          note,
          payment_method: paymentMethod,
          user_id: req.userId,
        },
      ])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({
      success: true,
      data: expense,
    });
  } catch (error) {
    next(error);
  }
};

// Update expense
const updateExpense = async (req, res, next) => {
  try {
    const { title, amount, categoryId, categoryName, date, note, paymentMethod } = req.body;

    // First check if expense belongs to user
    const { data: expense } = await supabase
      .from('expenses')
      .select('id')
      .eq('id', req.params.id)
      .eq('user_id', req.userId)
      .single();

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      });
    }

    // Update expense
    const { data: updatedExpense, error } = await supabase
      .from('expenses')
      .update({
        title,
        amount,
        category_id: categoryId,
        category_name: categoryName,
        date: new Date(date).toISOString(),
        note,
        payment_method: paymentMethod,
      })
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;

    res.json({
      success: true,
      data: updatedExpense,
    });
  } catch (error) {
    next(error);
  }
};

// Delete expense
const deleteExpense = async (req, res, next) => {
  try {
    // First check if expense belongs to user
    const { data: expense } = await supabase
      .from('expenses')
      .select('id')
      .eq('id', req.params.id)
      .eq('user_id', req.userId)
      .single();

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      });
    }

    // Delete expense
    const { error } = await supabase
      .from('expenses')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;

    res.json({
      success: true,
      message: 'Expense deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
};

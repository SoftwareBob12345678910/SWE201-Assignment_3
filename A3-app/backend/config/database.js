// Supabase is now initialized in supabaseClient.js
// This file is kept for compatibility

const supabase = require('./supabaseClient');

const connectDB = async () => {
  try {
    // Test connection by querying users table
    const { data, error } = await supabase
      .from('users')
      .select('id')
      .limit(1);

    if (error) {
      throw error;
    }
    
    console.log('Supabase connected successfully');
  } catch (error) {
    console.error('Supabase connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;

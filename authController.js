
const employees = require('../models/Employee');

// @desc    Auth employee & get token
// @route   POST /api/auth/login
// @access  Public
const login = (req, res) => {
  const { email, password } = req.body;

  const employee = employees.find((e) => e.email === email);

  if (employee && employee.password === password) {
    res.json({
      id: employee.id,
      name: employee.name,
      email: employee.email,
      // In a real app, you would return a JWT token here
      token: 'dummy-token',
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};

module.exports = { login };

const DailyEntry = require('../models/DailyEntry');
const Payment = require('../models/Payment');
const User = require('../models/User');

const getReports = async (req, res) => {
  try {
    const entries = await DailyEntry.find().populate('userId');
    const payments = await Payment.find().populate('userId');
    const customers = await User.find({ role: 'customer' });

    const totalRevenue = entries.reduce((sum, entry) => sum + entry.totalAmount, 0);
    const totalEntries = entries.length;
    const totalCustomers = customers.length;
    const pendingPayments = payments.filter(p => p.status === 'pending').length;

    // Group entries by date for chart
    const chartData = {};
    entries.forEach(entry => {
      const date = entry.date.toISOString().split('T')[0];
      if (!chartData[date]) {
        chartData[date] = 0;
      }
      chartData[date] += entry.totalAmount;
    });

    res.json({
      summary: {
        totalRevenue,
        totalEntries,
        totalCustomers,
        pendingPayments
      },
      entries,
      payments,
      chartData: Object.entries(chartData).map(([date, amount]) => ({ date, amount }))
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getReports };
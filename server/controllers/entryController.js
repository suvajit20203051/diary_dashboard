const DailyEntry = require('../models/DailyEntry');
const Product = require('../models/Product');
const User = require('../models/User');

const getEntries = async (req, res) => {
  try {
    const entries = await DailyEntry.find().populate('userId').sort({ date: -1 });
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getUserEntries = async (req, res) => {
  try {
    const currentUser = await User.findOne({ firebaseUID: req.user.uid });
    if (!currentUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    const entries = await DailyEntry.find({ userId: currentUser._id }).sort({ date: -1 }).populate('userId');
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const addEntry = async (req, res) => {
  try {
    const { userId, date, milkQty = 0, curdQty = 0, paneerQty = 0 } = req.body;
    const currentUser = await User.findOne({ firebaseUID: req.user.uid });
    if (!currentUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    let entryUserId = currentUser._id;
    if (currentUser.role === 'admin' && userId) {
      const selectedUser = await User.findById(userId);
      if (!selectedUser) {
        return res.status(404).json({ message: 'Customer not found' });
      }
      entryUserId = selectedUser._id;
    }

    if (currentUser.role !== 'admin' && userId && userId !== currentUser._id.toString()) {
      return res.status(403).json({ message: 'You can only add entries for your own account' });
    }

    let milkPrice = 50, curdPrice = 80, paneerPrice = 200;
    const milk = await Product.findOne({ name: 'Milk' });
    const curd = await Product.findOne({ name: 'Curd' });
    const paneer = await Product.findOne({ name: 'Paneer' });

    if (milk) milkPrice = milk.price;
    if (curd) curdPrice = curd.price;
    if (paneer) paneerPrice = paneer.price;

    const entryDate = date ? new Date(date) : new Date();
    const totalAmount = (milkQty * milkPrice) + (curdQty * curdPrice) + (paneerQty * paneerPrice);
    const entry = new DailyEntry({
      userId: entryUserId,
      date: entryDate,
      milkQty,
      curdQty,
      paneerQty,
      totalAmount,
      status: 'pending',
      adminComment: '',
      notification: '',
    });

    await entry.save();
    res.json(entry);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateEntry = async (req, res) => {
  try {
    const entry = await DailyEntry.findById(req.params.id);
    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }

    const { status, adminComment, milkQty, curdQty, paneerQty, date } = req.body;

    if (status) {
      entry.status = status;
    }
    if (adminComment !== undefined) {
      entry.adminComment = adminComment;
    }
    if (status === 'rejected') {
      entry.notification = adminComment
        ? `Your entry was rejected: ${adminComment}`
        : 'Your entry was rejected by the administrator.';
    } else if (status === 'approved') {
      entry.notification = 'Your entry has been approved by the administrator.';
    }
    if (milkQty !== undefined) {
      entry.milkQty = milkQty;
    }
    if (curdQty !== undefined) {
      entry.curdQty = curdQty;
    }
    if (paneerQty !== undefined) {
      entry.paneerQty = paneerQty;
    }
    if (date) {
      entry.date = new Date(date);
    }

    if (milkQty !== undefined || curdQty !== undefined || paneerQty !== undefined) {
      const milk = await Product.findOne({ name: 'Milk' });
      const curd = await Product.findOne({ name: 'Curd' });
      const paneer = await Product.findOne({ name: 'Paneer' });

      let milkPrice = 50, curdPrice = 80, paneerPrice = 200;
      if (milk) milkPrice = milk.price;
      if (curd) curdPrice = curd.price;
      if (paneer) paneerPrice = paneer.price;
      entry.totalAmount = (entry.milkQty * milkPrice) + (entry.curdQty * curdPrice) + (entry.paneerQty * paneerPrice);
    }

    await entry.save();
    res.json(entry);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteEntry = async (req, res) => {
  try {
    await DailyEntry.findByIdAndDelete(req.params.id);
    res.json({ message: 'Entry deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getEntries, getUserEntries, addEntry, updateEntry, deleteEntry };
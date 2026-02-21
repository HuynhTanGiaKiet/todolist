const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const User = require('../models/User');
const Task = require('../models/Task');

// Yêu cầu: Mã hóa password của user
router.post('/users/register', async (req, res) => {
    try {
        const { username, password, lastName, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, password: hashedPassword, lastName, role });
        await newUser.save();
        res.json({ message: 'Tạo user thành công', user: newUser });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Lấy hết tất cả các task đang có
router.get('/tasks', async (req, res) => {
    const tasks = await Task.find().populate('assignees.user', 'username');
    res.json(tasks);
});

// Lấy task theo tên user
router.get('/tasks/user/:username', async (req, res) => {
    const user = await User.findOne({ username: req.params.username });
    if (!user) return res.status(404).json({ message: 'Không tìm thấy user' });
    const tasks = await Task.find({ 'assignees.user': user._id }).populate('assignees.user', 'username');
    res.json(tasks);
});

// Xuất các task trong ngày hiện tại
router.get('/tasks/today', async (req, res) => {
    const startOfDay = new Date(); startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(); endOfDay.setHours(23, 59, 59, 999);
    const tasks = await Task.find({ createdAt: { $gte: startOfDay, $lte: endOfDay } });
    res.json(tasks);
});

// Xuất các task chưa hoàn thành
router.get('/tasks/pending', async (req, res) => {
    const tasks = await Task.find({ isFullyDone: false });
    res.json(tasks);
});

// Xuất các task với những user có họ là 'nguyễn'
router.get('/tasks/nguyen', async (req, res) => {
    const users = await User.find({ lastName: { $regex: /nguyễn/i } });
    const userIds = users.map(u => u._id);
    const tasks = await Task.find({ 'assignees.user': { $in: userIds } }).populate('assignees.user', 'username lastName');
    res.json(tasks);
});

module.exports = router;
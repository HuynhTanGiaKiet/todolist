const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Task = require('../models/Task');

// Hiển thị giao diện trang chủ
router.get('/', async (req, res) => {
    const users = await User.find();
    const tasks = await Task.find().populate('assignees.user', 'username role');
    res.render('index', { users, tasks });
});

// Thêm công việc (Level 2 & 3)
router.post('/task/add', async (req, res) => {
    const { title, assignees } = req.body;
    // Chuyển assignees thành mảng đối tượng { user: id, isDone: false }
    const assigneesArray = Array.isArray(assignees) ? assignees : (assignees ? [assignees] : []);
    const formattedAssignees = assigneesArray.map(id => ({ user: id, isDone: false }));

    const newTask = new Task({ title, assignees: formattedAssignees });
    await newTask.save();
    res.redirect('/');
});

// Đánh dấu 1 người đã hoàn thành nhiệm vụ (Level 3)
router.post('/task/complete/:taskId/user/:userId', async (req, res) => {
    const task = await Task.findById(req.params.taskId);
    
    // Tìm người dùng trong mảng assignees và chuyển isDone thành true
    let allDone = true;
    task.assignees.forEach(assignee => {
        if (assignee.user.toString() === req.params.userId) {
            assignee.isDone = true;
        }
        if (!assignee.isDone) {
            allDone = false; // Kiểm tra xem tất cả mọi người đã làm xong chưa
        }
    });

    // Nếu tất cả đã xong thì task mới tính là hoàn thành
    if (allDone) {
        task.isFullyDone = true;
        task.doneAt = Date.now();
    }

    await task.save();
    res.redirect('/');
});

// Xóa công việc
router.delete('/task/delete/:taskId', async (req, res) => {
    await Task.findByIdAndDelete(req.params.taskId);
    res.redirect('/');
});

module.exports = router;
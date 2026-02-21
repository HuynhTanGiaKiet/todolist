const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    doneAt: { type: Date, default: null },
    isFullyDone: { type: Boolean, default: false },
    // Level 3: 1 task có thể giao cho nhiều người
    assignees: [{
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        isDone: { type: Boolean, default: false }
    }]
});

module.exports = mongoose.model('Task', taskSchema);
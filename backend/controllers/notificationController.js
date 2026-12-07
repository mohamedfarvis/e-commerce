const Notification = require('../models/Notification');

// @desc    Get all notifications for logged in user
// @route   GET /api/notifications
// @access  Private
const getNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find({ user: req.user._id })
            .sort({ createdAt: -1 })
            .limit(20);
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Mark notification as read
// @route   PUT /api/notifications/:id/read
// @access  Private
const markAsRead = async (req, res) => {
    try {
        const notification = await Notification.findById(req.params.id);

        if (notification) {
            if (notification.user.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: 'Not authorized' });
            }
            notification.isRead = true;
            await notification.save();
            res.json({ message: 'Notification marked as read' });
        } else {
            res.status(404).json({ message: 'Notification not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Utility function to create notifications (internal)
const createNotification = async (userId, title, message, type = 'system') => {
    try {
        await Notification.create({
            user: userId,
            title,
            message,
            type
        });
        return true;
    } catch (error) {
        console.error('Error creating notification:', error);
        return false;
    }
};

const User = require('../models/User');

const notifyAdmins = async (title, message, type = 'system') => {
    try {
        const admins = await User.find({ isAdmin: true, _id: { $ne: null } });
        if (admins.length > 0) {
            const notifications = admins.map(admin => ({
                user: admin._id,
                title,
                message,
                type
            }));
            await Notification.insertMany(notifications);
        }
        return true;
    } catch (error) {
        console.error('Error notifying admins:', error);
        return false;
    }
};

module.exports = {
    getNotifications,
    markAsRead,
    createNotification,
    notifyAdmins
};

const notificationService = require("../services/notificationService");

// Get all notifications
exports.getNotifications = async (req, res, next) => {

    try {

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const type = req.query.type || null;

        const notifications =
            await notificationService.getAllNotifications(page, limit);

        res.status(200).json({
            success: true,
            page,
            limit,
            count: notifications.length,
            data: notifications
        });

    } catch (error) {
        next(error);
    }

};

// Get notification by ID
exports.getNotificationById = async (req, res, next) => {
    try {
        const notification = await notificationService.getNotificationById(req.params.id);

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        res.status(200).json({
            success: true,
            data: notification
        });

    } catch (error) {
        next(error);
    }
};

// Create notification
exports.createNotification = async (req, res, next) => {
    try {
        const { type, message } = req.body;

        if (!type || !message) {
            return res.status(400).json({
                success: false,
                message: "Type and Message are required"
            });
        }

        if (!["Placement", "Result", "Event"].includes(type)) {
            return res.status(400).json({
                success: false,
                message: "Invalid notification type"
            });
        }

        const page = parseInt(req.query.page) || 1;
const limit = parseInt(req.query.limit) || 10;

const notifications =
await notificationService.getAllNotifications(page, limit);

        res.status(201).json({
            success: true,
            data: notification
        });

    } catch (error) {
        next(error);
    }
};

// Mark notification as read
exports.markAsRead = async (req, res, next) => {
    try {

        const notification = await notificationService.markNotificationAsRead(req.params.id);

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Notification marked as read",
            data: notification
        });

    } catch (error) {
        next(error);
    }
};

// Delete notification
exports.deleteNotification = async (req, res, next) => {
    try {

        const notification = await notificationService.deleteNotification(req.params.id);

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Notification deleted successfully",
            data: notification
        });

    } catch (error) {
        next(error);
    }
};
exports.searchNotifications = async (req, res, next) => {

    try {

        const keyword = req.query.keyword;

        const notifications =
            await notificationService.searchNotifications(keyword);

        res.status(200).json({
            success: true,
            count: notifications.length,
            data: notifications
        });

    } catch (error) {
        next(error);
    }

};
exports.getPriorityNotifications = async (req, res, next) => {

    try {

        const notifications =
            await notificationService.getPriorityNotifications();

        res.status(200).json({
            success: true,
            count: notifications.length,
            data: notifications
        });

    } catch (err) {
        next(err);
    }

};
exports.getStats = async (req,res,next)=>{

try{

const stats =
await notificationService.getNotificationStats();

res.json(stats);

}catch(err){

next(err);

}

}
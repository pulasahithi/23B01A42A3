const validateNotification = (req, res, next) => {

    const { type, message } = req.body || {};

    if (!type || !message) {
        return res.status(400).json({
            success: false,
            message: "Type and message are required"
        });
    }

    const allowedTypes = [
        "Placement",
        "Result",
        "Event"
    ];

    if (!allowedTypes.includes(type)) {
        return res.status(400).json({
            success: false,
            message: "Invalid notification type"
        });
    }

    next();

};

module.exports = validateNotification;
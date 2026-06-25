const affordmedService = require("../services/affordmedService");

// Fetch notifications from Affordmed Evaluation API
exports.getAffordmedNotifications = async (req, res, next) => {
    try {

        const notifications = await affordmedService.fetchNotifications();

        res.status(200).json({
            success: true,
            message: "Affordmed notifications fetched successfully",
            count: notifications.length,
            data: notifications
        });

    } catch (error) {

        console.error("Affordmed API Error:", error.response?.data || error.message);

        res.status(error.response?.status || 500).json({
            success: false,
            message: "Failed to fetch notifications from Affordmed API",
            error: error.response?.data || error.message
        });

    }
};
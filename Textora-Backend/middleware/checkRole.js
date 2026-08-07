// Check User Role
export function checkRole(...roles) {
    return (req, res, next) => {
        try {

            // Check authenticated user
            if (!req.user) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized access.",
                });
            }

            // Check allowed roles
            if (!roles.includes(req.user.role)) {
                return res.status(403).json({
                    success: false,
                    message: "Access denied.",
                });
            }

            next();

        } catch (error) {

            console.error("Role Middleware Error:", error);

            return res.status(500).json({
                success: false,
                message: "Internal Server Error.",
            });
        }
    };
}
const users = new Map();

const COOLDOWN = 5000;

setInterval(() => {
    const now = Date.now();

    for (const [uid, lastMessage] of users.entries()) {
        if (now - lastMessage > 5 * 60 * 1000) { 
            users.delete(uid);
        }
    }
}, 60000);

function messageRateLimiter(req, res, next) {
    const uid = req.user.uid;
    const now = Date.now();

    const lastMessage = users.get(uid);

    if (lastMessage && now - lastMessage < COOLDOWN) {
        return res.status(429).json({
            success: false,
            message: "Você está enviando mensagens muito rápido."
        });
    }

    users.set(uid, now);

    next();
}

module.exports = messageRateLimiter;
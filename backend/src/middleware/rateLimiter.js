import ratelimit from '../config/upstash.js';

const rateLimiter = async (req, res, next) => {
    try {
        const { success } = await ratelimit.limit('4a245b24-fdc1-4273-8524-fead0c01fdef');

        if (!success) {
            return res.status(429).json({ message: 'Too many requests, please try again later.' });
        }

        next();
    } catch (error) {
        next(error);
    }
}

export default rateLimiter;
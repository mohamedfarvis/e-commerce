const Subscriber = require('../models/Subscriber');

// @desc    Subscribe to newsletter
// @route   POST /api/subscribers
// @access  Public
const subscribeToNewsletter = async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ message: 'Email is required' });
    }

    const subscriberExists = await Subscriber.findOne({ email });

    if (subscriberExists) {
        return res.status(400).json({ message: 'You are already subscribed!' });
    }

    const subscriber = await Subscriber.create({ email });

    if (subscriber) {
        res.status(201).json({ message: 'Thank you for subscribing to our newsletter!' });
    } else {
        res.status(400).json({ message: 'Invalid subscriber data' });
    }
};

module.exports = {
    subscribeToNewsletter
};

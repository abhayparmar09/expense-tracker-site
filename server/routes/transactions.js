const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const { protect } = require('../middleware/authMiddleware');


router.use(protect);


router.get('/', async (req, res) => {

    const transactions = await Transaction.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(transactions);
});


router.post('/', async (req, res) => {
    if (!req.body.text || !req.body.amount) {
        return res.status(400).json({ message: 'Please add text and amount' });
    }
    const transaction = await Transaction.create({
        text: req.body.text,
        amount: req.body.amount,
        category: req.body.category,
        user: req.user.id, 
    });
    res.status(200).json(transaction);
});


router.delete('/:id', async (req, res) => {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
        return res.status(404).json({ message: 'Transaction not found' });
    }

    if (transaction.user.toString() !== req.user.id) {
        return res.status(401).json({ message: 'User not authorized' });
    }
    await transaction.deleteOne();
    res.status(200).json({ id: req.params.id });
});



module.exports = router;
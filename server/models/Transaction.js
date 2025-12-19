const mongoose = require('mongoose');

const transactionSchema = mongoose.Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    text: { type: String, required: [true, 'Please add some text'] }, 
    amount: { type: Number, required: [true, 'Please add a positive or negative number'] }, 
    category: { type: String, default: 'General' }, 
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);
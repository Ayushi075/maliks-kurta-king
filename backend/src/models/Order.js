const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  products: [{
    product_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product"
    },
    quantity: Number
  }],

  totalAmount: Number,

  status: {
    type: String,
    default: "Pending"
  }
}, {
  timestamps: true,
  collection: "shared_orders"
});

module.exports = mongoose.model("Order", orderSchema);
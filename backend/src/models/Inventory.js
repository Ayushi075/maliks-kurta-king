const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema({
  product_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },

  quantity: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true,
  collection: "shared_inventory"
});

module.exports = mongoose.model("Inventory", inventorySchema);
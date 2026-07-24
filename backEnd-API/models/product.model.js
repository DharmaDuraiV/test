const { Schema, model } = require("mongoose");

const productSchema = new Schema({
  productname: String,
  price: Number,
  description: String,
  isAvaliable: Boolean,
});

// mongodb --> when db is created

const Product = model("products", productSchema);

module.exports = Product;

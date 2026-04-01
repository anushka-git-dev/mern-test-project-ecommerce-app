import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    productID : {
      type : String,
      required : true,
      unique : true
    },
    name: {
      type: String,
      required: true,
    },
    labeledPrice: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    altName: {
      type: String,
    },
    description: {
      type: String,
      required: true,
    },
    img : {
      type : String,
      required : true
    },
    stock : {
      type : Number,
      required : true
    },
    isAvailable : {
      type : String,
      required : true
    }
});

const Product = mongoose.model("Product", productSchema);

export default Product;
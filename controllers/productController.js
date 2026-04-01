import Product from "../models/product.js";
import { isAdmin } from "./userController.js";

// Create product
export const createProduct = async (req, res) => {
  //use isAdmin function
  if(!isAdmin(req)){
    return res.status(403).json({
        success: false,
        message: "You are unauthorized user.",
    });
  }

  try {
    const product = await Product.create(req.body);

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to create product",
      error: error.message,
    });
  }
};

// Get all products
export async function getAllProducts(req, res){
  try{
    if(isAdmin(req)){
      const products = await Product.find()
      res.json(products)
    }
    else{
      const products = await Product.find({isAvailable : "Yes"})
      res.json(products)
    }
  }
  catch(error){
    res.status(400).json({
      success: false,
      message: "Failed to get products",
      error: error.message,
    });
  }
};

// Delete product
export async function deleteProduct(req, res) {
  if(!isAdmin(req)){
    res.status(403).json({
      message : "You are unauthorized user."
    })
    return
  }
  try{
    await Product.deleteOne({productID : req.params.productID})
    res.status(200).json({
      message : "Product deleted successfully"
    })
  }
  catch(error){
    res.status(400).json({
      success: false,
      message: "Failed to delete product",
      error: error.message,
    });
  }
};

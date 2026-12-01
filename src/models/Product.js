import mongoose, { model } from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Название не может быть пустым"],
    trim: true,
  },
  material: {
    type: String,
    required: [true, "Материал не может быть пустым"],
    trim: true,
  },
  price: {
    type: Number,
    required: [true, "Цена товара не может быть пустой"],
    min: 0,
  },
  image: {
    type: String,
    required: [true, "Изображение не может быть пустым"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Описание товара не может быть пустым"],
    trim: true,
  },
});

export default mongoose.model("Product", productSchema);

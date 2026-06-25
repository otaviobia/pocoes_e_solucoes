import { DataTypes } from 'sequelize';
import sequelize from '../database.js';

const Product = sequelize.define(
  'Product',
  {
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING },
    image: { type: DataTypes.STRING },
    price: { type: DataTypes.STRING, allowNull: false }
  },
  {
  	timestamps: false,
  },
);

export default Product;

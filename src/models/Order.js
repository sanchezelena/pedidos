const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const User = require("./User");

const Order = sequelize.define("Order", {
  items: {
    type: DataTypes.JSON,
    allowNull: false
  }
});

Order.belongsTo(User);
User.hasMany(Order);

module.exports = Order;

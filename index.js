require("dotenv").config();
const app = require("./src/app");
const sequelize = require("./src/config/database");
const User = require("./src/models/User");
const Product = require("./src/models/Product");
const Order = require("./src/models/Order");

const PORT = process.env.PORT || 3000;

sequelize.sync().then(() => {
  console.log("Database synced");
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});

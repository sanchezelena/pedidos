const Product = require("../models/Product");
const sequelize = require("../config/database");

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

describe("Product Model", () => {
  test("should create a product", async () => {
    const product = await Product.create({ name: "Pizza", price: 12.5 });
    expect(product.name).toBe("Pizza");
    expect(product.price).toBe(12.5);
  });
});

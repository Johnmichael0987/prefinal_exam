module.exports = (sequelize, DataType) => {
  const User = sequelize.define("Order_item", {
    quantity: {
      type: DataType.STRING,
      allowNull: false,
    },
    price: {
      type: DataType.INTEGERS,
      allowNull: false,
    },
  });
};

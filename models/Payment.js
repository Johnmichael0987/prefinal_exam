module.exports = (sequelize, DataType) => {
  const User = sequelize.define("Payment", {
    id: {
      type: DataType.STRING,
      allowNull: false,
    },
    payment_date: {
      type: DataType.INTEGERS,
      allowNull: false,
    },
    payment_method: {
      type: DataType.STRING,
      allowNull: false,
    },
    amount: {
      type: DataType.FLOAT,
      allowNull: false,
    },
  });
};

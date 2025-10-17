module.exports = (sequelize, DataType) => {
  const User = sequelize.define("Order", {
    id: {
      type: DataType.INT,
      allowNull: false,
    },
    name: {
      type: DataType.STRING,
      allowNull: false,
    },
    email: {
      type: DataType.STRING,
      allowNull: false,
    },
    phone: {
      type: DataType.STRING,
      allowNull: false,
    },
  });
};

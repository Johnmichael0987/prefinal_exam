module.exports = (sequelize, DataType) => {
  const User = sequelize.define("Customer", {
    id: {
      type: DataType.STRING,
      allowNull: false,
    },
    name: {
      type: DataType.INTEGERS,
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

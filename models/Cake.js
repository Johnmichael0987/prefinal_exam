module.exports = (sequelize, DataType) => {
  const User = sequelize.define("Cake", {
    id: {
      type: DataType.STRING,
      allowNull: false,
    },
    name: {
      type: DataType.STRING,
      allowNull: false,
    },
    flavor: {
      type: DataType.STRING,
      allowNull: false,
    },
    size: {
      type: DataType.STRING,
      allowNull: false,
    },
    price: {
      type: DataType.FLOAT,
      allowNull: false,
    },
  });
};

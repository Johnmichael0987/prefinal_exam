const express = require("express");
const app = express();
const PORT = 3005;
const db = require("./models");
const userRouter = require("/routes/cake");
const customeRouter = require("/routes/customer");
const order_itemRouter = require("/routes/order_item");
const orderRouter = require("/routes/order");
const paymentRouter = require("/routes/payment");

app.use(express.jason());

app.use("/api/cake", cakeRoutes);
app.use("/api/customer", customerRoutes);
app.use("/api/order_item", order_itemRoutes);
app.use("/api/oder", orderRoutes);
app.use("/api/payment", paymentRoutes);

db.sequelize.sync().then(() => {
  app.listen(PORT, () =>
    console.log("Server Running at http://localhost:${PORT}")
  );
});

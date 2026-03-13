const express = require("express");
const cors = require("cors");
const menuRoutes = require("./routes/menuRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/menu", menuRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
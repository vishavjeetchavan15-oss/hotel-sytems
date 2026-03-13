const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all menu items
router.get("/", (req, res) => {
  db.query("SELECT * FROM menu", (err, result) => {
    if (err) throw err;
    res.send(result);
  });
});

// Add menu item (Admin)
router.post("/", (req, res) => {
  const { name, price, image} = req.body;
  db.query(
    "INSERT INTO menu (name, price, image) VALUES (?, ?, ?)",
    [name, price, image],
    () => res.send("Item Added")
  );
});

// Update menu item
router.put("/:id", (req, res) => {
  const { name, price } = req.body;
  db.query(
    "UPDATE menu SET name=?, price=? WHERE id=?",
    [name, price, req.params.id],
    () => res.send("Item Updated")
  );
});

// Delete menu item
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM menu WHERE id=?",
    [req.params.id],
    () => res.send("Item Deleted")
  );
});

module.exports = router;
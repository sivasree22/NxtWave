const express = require("express");
const router = express.Router();
const db = require("../database.cjs");

router.get("/:customerId", (req, res) => {
  db.all(
    "SELECT * FROM addresses WHERE customer_id = ?",
    [req.params.customerId],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
});

router.post("/", (req, res) => {
  const { customer_id, address_line, city, state, pincode } = req.body;

  db.run(
    `INSERT INTO addresses (customer_id, address_line, city, state, pincode)
     VALUES (?, ?, ?, ?, ?)`,
    [customer_id, address_line, city, state, pincode],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID });
    }
  );
});

module.exports = router;

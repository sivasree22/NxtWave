const express = require("express");
const router = express.Router();
const db = require("../database.cjs");

router.get("/", (req, res) => {
  db.query("SELECT * FROM customers", (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});


router.get("/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM customers WHERE id = ?",
    [id],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Database error" });
      }
      res.json(results[0]); 
    }
  );
});


router.post("/", (req, res) => {
  const { first_name, last_name, phone, city, state, pincode } = req.body;

  db.query(
    `INSERT INTO customers
     (first_name, last_name, phone, city, state, pincode)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [first_name, last_name, phone, city, state, pincode],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Insert failed" });
      }

      res.json({
        message: "Customer inserted successfully",
        id: result.insertId
      });
    }
  );
});

module.exports = router;

const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",          
  password: "Sree@2211",
  database: "customer_db"
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:", err.message);
  } else {
    console.log("Connected to MySQL database");
  }
});

module.exports = db;

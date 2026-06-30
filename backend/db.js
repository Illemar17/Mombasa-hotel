const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "hayabusa.proxy.rlwy.net",
  user: "root",
  password: "tQxMdeFdGmkUrcNmVQUMFXCekCtJuzUx",
  database: "railway",
  port: 51632
});

db.connect(err => {
  if (err) {
    console.log(err);
  } else {
    console.log("Connected to Railway MySQL");
  }
});

module.exports = db;
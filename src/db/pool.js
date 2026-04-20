const { Pool } = require("pg");

module.exports = new Pool({
  host: "localhost",
  user: "rafael",
  database: "inventory",
  password: "R4fael!",
  port: 5432
});
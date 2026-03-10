import mysql from "mysql2";

export const db = mysql.createConnection({
  host: process.env.USER_DB_HOST || "localhost",
  user: process.env.USER_DB_USER || "root",
  password: process.env.USER_DB_PASSWORD || "Zohokowsik@2008",
  database: process.env.USER_DB_NAME || "UserDetails",
  port: Number(process.env.USER_DB_PORT || 3306)
});

db.connect(err => {
  if (err) console.log(err);
  console.log("Connected to MySQL");
});

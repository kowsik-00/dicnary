import mysql from "mysql2";

export const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Zohokowsik@2008",
  database: "UserDetails"
});

db.connect(err => {
  if (err) console.log(err);
  console.log("Connected to MySQL");
});

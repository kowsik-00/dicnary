import mysql from "mysql2";

export const dbd = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Zohokowsik@2008",
  database: "DicnaryJS"
});

dbd.connect(err => {
  if (err) console.log(err);
  console.log("Connected to MySQL");
});

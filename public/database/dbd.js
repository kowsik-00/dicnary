import mysql from "mysql2";

export const dbd = mysql.createConnection({
  host: process.env.DICT_DB_HOST || "localhost",
  user: process.env.DICT_DB_USER || "root",
  password: process.env.DICT_DB_PASSWORD || "Zohokowsik@2008",
  database: process.env.DICT_DB_NAME || "DicnaryJS",
  port: Number(process.env.DICT_DB_PORT || 3306)
});

dbd.connect(err => {
  if (err) console.log(err);
  console.log("Connected to MySQL");
});

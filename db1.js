var mysql = require('mysql');

var con = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "",
    database: "shopping_db"
});

con.connect(function(err) {
    if (err) throw err;
    console.log("Connected to shopping_db!");

    var sql = `CREATE TABLE IF NOT EXISTS products (
        product_id INT AUTO_INCREMENT PRIMARY KEY,
        product_name VARCHAR(100),
        original_price DECIMAL(10,2),
        discount_percentage DECIMAL(5,2),
        discount_amount DECIMAL(10,2),
        final_price DECIMAL(10,2)
    )`;

    con.query(sql, function(err, result) {
        if (err) throw err;
        console.log("Products table created!");
        con.end();
    });
});
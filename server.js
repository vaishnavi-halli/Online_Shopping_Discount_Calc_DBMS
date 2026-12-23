var path = require('path');
var express = require('express');
var mysql = require('mysql');

var app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.get('/', function(req, res) {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
var con = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "",
    database: "shopping_db"
});

con.connect(function(err) {
    if (err) throw err;
    console.log("Database Connected!");
});

// Display all products
app.get('/products', function(req, res) {
    var sql = "SELECT * FROM products";

    con.query(sql, function(err, result) {
        if (err) throw err;
        res.json(result);
    });
});

// Add product
app.post('/add', function(req, res) {
    var name = req.body.product_name;
    var price = Number(req.body.original_price);
    var discount = Number(req.body.discount_percentage);

    var discountAmount = price * discount / 100;
    var finalPrice = price - discountAmount;

    var sql = `INSERT INTO products
    (product_name, original_price, discount_percentage,
    discount_amount, final_price)
    VALUES (?, ?, ?, ?, ?)`;

    con.query(sql,
        [name, price, discount, discountAmount, finalPrice],
        function(err, result) {
            if (err) throw err;
            res.send("Product added successfully!");
        });
});

// Update product
app.post('/update', function(req, res) {
    var id = req.body.product_id;
    var name = req.body.product_name;
    var price = Number(req.body.original_price);
    var discount = Number(req.body.discount_percentage);

    var discountAmount = price * discount / 100;
    var finalPrice = price - discountAmount;

    var sql = `UPDATE products SET
    product_name = ?,
    original_price = ?,
    discount_percentage = ?,
    discount_amount = ?,
    final_price = ?
    WHERE product_id = ?`;

    con.query(sql,
        [name, price, discount, discountAmount, finalPrice, id],
        function(err, result) {
            if (err) throw err;
            res.send("Product updated successfully!");
        });
});

// Delete product
app.post('/delete', function(req, res) {
    var id = req.body.product_id;

    var sql = "DELETE FROM products WHERE product_id = ?";

    con.query(sql, [id], function(err, result) {
        if (err) throw err;
        res.send("Product deleted successfully!");
    });
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running");
});

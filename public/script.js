
var form = document.getElementById("productForm");

var products = JSON.parse(localStorage.getItem("products")) || [];
var nextId = Number(localStorage.getItem("nextId")) || 1;

// Save products in browser storage
function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("nextId", nextId);
}

// Calculate discount and save or update product
form.addEventListener("submit", function(e) {
    e.preventDefault();

    var id = document.getElementById("product_id").value;
    var name = document.getElementById("product_name").value.trim();
    var price = Number(document.getElementById("original_price").value);
    var discount = Number(document.getElementById("discount_percentage").value);

    if (name === "" || price <= 0 || discount < 0 || discount > 100) {
        alert("Please enter valid product details!");
        return;
    }

    var discountAmount = price * discount / 100;
    var finalPrice = price - discountAmount;

    var product = {
        product_id: id ? Number(id) : nextId++,
        product_name: name,
        original_price: price,
        discount_percentage: discount,
        discount_amount: discountAmount,
        final_price: finalPrice
    };

    if (id) {
        var index = products.findIndex(function(p) {
            return p.product_id === Number(id);
        });

        if (index !== -1) {
            products[index] = product;
        }

        alert("Product updated successfully!");
    } else {
        products.push(product);
        alert("Product added successfully!");
    }

    saveProducts();

    document.getElementById("result").innerHTML =
        "Discount Amount: ₹" + discountAmount.toFixed(2) +
        "<br>Final Price: ₹" + finalPrice.toFixed(2);

    form.reset();
    document.getElementById("product_id").value = "";
    document.getElementById("saveBtn").innerText = "Calculate & Save";

    loadProducts();
});

// SELECT: Display all products
function loadProducts() {
    var list = document.getElementById("productList");
    list.innerHTML = "";

    products.forEach(function(p) {
        var row = document.createElement("tr");

        var values = [
            p.product_id,
            p.product_name,
            "₹" + p.original_price.toFixed(2),
            p.discount_percentage + "%",
            "₹" + p.discount_amount.toFixed(2),
            "₹" + p.final_price.toFixed(2)
        ];

        values.forEach(function(value) {
            var cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        var actionCell = document.createElement("td");

        var editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit";

        editButton.onclick = function() {
            editProduct(
                p.product_id,
                p.product_name,
                p.original_price,
                p.discount_percentage
            );
        };

        var deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete";

        deleteButton.onclick = function() {
            deleteProduct(p.product_id);
        };

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        list.appendChild(row);
    });
}

// UPDATE: Fill form with existing product details
function editProduct(id, name, price, discount) {
    document.getElementById("product_id").value = id;
    document.getElementById("product_name").value = name;
    document.getElementById("original_price").value = price;
    document.getElementById("discount_percentage").value = discount;

    document.getElementById("saveBtn").innerText = "Update Product";
}

// DELETE: Remove product
function deleteProduct(id) {
    if (confirm("Are you sure you want to delete this product?")) {
        products = products.filter(function(p) {
            return p.product_id !== id;
        });

        saveProducts();
        alert("Product deleted successfully!");
        loadProducts();
    }
}

// Load saved products when website opens
loadProducts();

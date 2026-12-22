var form = document.getElementById("productForm");

// Calculate discount and save product
form.addEventListener("submit", function(e) {
    e.preventDefault();

    var id = document.getElementById("product_id").value;
    var name = document.getElementById("product_name").value;
    var price = Number(document.getElementById("original_price").value);
    var discount = Number(document.getElementById("discount_percentage").value);

    if (price <= 0 || discount < 0 || discount > 100) {
        alert("Enter valid price and discount!");
        return;
    }

    var discountAmount = price * discount / 100;
    var finalPrice = price - discountAmount;

    document.getElementById("result").innerHTML =
        "Discount Amount: ₹" + discountAmount.toFixed(2) +
        "<br>Final Price: ₹" + finalPrice.toFixed(2);

    var data = {
        product_id: id,
        product_name: name,
        original_price: price,
        discount_percentage: discount
    };

    var url = id ? "/update" : "/add";

    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(response => response.text())
    .then(message => {
        alert(message);
        form.reset();
        document.getElementById("product_id").value = "";
        document.getElementById("saveBtn").innerText = "Calculate & Save";
        loadProducts();
    });
});

// Display products
function loadProducts() {
    fetch('/products')
    .then(response => response.json())
    .then(data => {
        var rows = "";

        data.forEach(function(p) {
            rows += `
            <tr>
                <td>${p.product_id}</td>
                <td>${p.product_name}</td>
                <td>₹${p.original_price}</td>
                <td>${p.discount_percentage}%</td>
                <td>₹${p.discount_amount}</td>
                <td>₹${p.final_price}</td>
                <td>
                    <button class="edit"
                    onclick="editProduct(${p.product_id},
                    '${String(p.product_name).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}',
                    ${p.original_price},
                    ${p.discount_percentage})">Edit</button>

                    <button class="delete"
                    onclick="deleteProduct(${p.product_id})">Delete</button>
                </td>
            </tr>`;
        });

        document.getElementById("productList").innerHTML = rows;
    });
}

// Fill form for updating
function editProduct(id, name, price, discount) {
    document.getElementById("product_id").value = id;
    document.getElementById("product_name").value = name;
    document.getElementById("original_price").value = price;
    document.getElementById("discount_percentage").value = discount;

    document.getElementById("saveBtn").innerText = "Update Product";
}

// Delete product
function deleteProduct(id) {
    if (confirm("Are you sure you want to delete this product?")) {
        fetch('/delete', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ product_id: id })
        })
        .then(response => response.text())
        .then(message => {
            alert(message);
            loadProducts();
        });
    }
}

// Load products when page opens
loadProducts();
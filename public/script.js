
var form = document.getElementById("productForm");

var products = JSON.parse(localStorage.getItem("products")) || [];
var nextId = Number(localStorage.getItem("nextId")) || 1;

var currentView = "table";
var toastTimer;

// Save products
function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("nextId", nextId);
}

// Format currency
function formatPrice(amount) {
    return "₹" + amount.toFixed(2);
}

// Toast notification
function showToast(message) {
    var toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function() {
        toast.classList.remove("show");
    }, 2500);
}

// Live discount calculation
function calculatePreview() {
    var price = Number(document.getElementById("original_price").value);
    var discount = Number(document.getElementById("discount_percentage").value);

    if (price > 0 && discount >= 0 && discount <= 100) {
        var saved = price * discount / 100;
        var finalPrice = price - saved;

        document.getElementById("previewDiscount").textContent =
            formatPrice(saved);

        document.getElementById("previewFinal").textContent =
            formatPrice(finalPrice);

        document.getElementById("previewTag").textContent =
            discount + "% OFF";
    } else {
        document.getElementById("previewDiscount").textContent = "₹0.00";
        document.getElementById("previewFinal").textContent = "₹0.00";
        document.getElementById("previewTag").textContent = "0% OFF";
    }
}

document.getElementById("original_price").addEventListener(
    "input", calculatePreview
);

document.getElementById("discount_percentage").addEventListener(
    "input", calculatePreview
);

// Add or update product
form.addEventListener("submit", function(e) {
    e.preventDefault();

    var id = document.getElementById("product_id").value;
    var name = document.getElementById("product_name").value.trim();
    var price = Number(document.getElementById("original_price").value);
    var discount = Number(document.getElementById("discount_percentage").value);

    if (
        name === "" ||
        !Number.isFinite(price) ||
        !Number.isFinite(discount) ||
        price <= 0 ||
        discount < 0 ||
        discount > 100
    ) {
        showToast("Please enter valid product details!");
        return;
    }

    var saved = price * discount / 100;

    var product = {
        product_id: id ? Number(id) : nextId++,
        product_name: name,
        original_price: price,
        discount_percentage: discount,
        discount_amount: saved,
        final_price: price - saved
    };

    if (id) {
        var index = products.findIndex(function(p) {
            return p.product_id === Number(id);
        });

        if (index !== -1) {
            products[index] = product;
            showToast("Product updated successfully! 💜");
        }
    } else {
        products.push(product);
        showToast("Product added successfully! 💛");
    }

    saveProducts();

    form.reset();
    resetForm();
    loadProducts();
});

// Reset form
function resetForm() {
    document.getElementById("product_id").value = "";
    document.getElementById("saveBtn").textContent =
        "✨ Calculate & Save";

    calculatePreview();
}

document.getElementById("resetBtn").addEventListener("click", function() {
    form.reset();
    resetForm();
    showToast("Form cleared!");
});

// Create table cell safely
function createCell(value) {
    var cell = document.createElement("td");
    cell.textContent = value;
    return cell;
}

// Create action buttons
function createActions(id) {
    var container = document.createElement("div");

    var editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "edit";

    editButton.onclick = function() {
        editProduct(id);
    };

    var deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete";

    deleteButton.onclick = function() {
        deleteProduct(id);
    };

    container.appendChild(editButton);
    container.appendChild(deleteButton);

    return container;
}

// Display table
function displayTable(items) {
    var list = document.getElementById("productList");
    list.innerHTML = "";

    items.forEach(function(p) {
        var row = document.createElement("tr");

        row.appendChild(createCell(p.product_id));
        row.appendChild(createCell(p.product_name));
        row.appendChild(createCell(formatPrice(p.original_price)));
        row.appendChild(createCell(p.discount_percentage + "%"));
        row.appendChild(createCell(formatPrice(p.discount_amount)));
        row.appendChild(createCell(formatPrice(p.final_price)));

        var actionCell = document.createElement("td");
        actionCell.appendChild(createActions(p.product_id));

        row.appendChild(actionCell);
        list.appendChild(row);
    });
}

// Display product cards
function displayCards(items) {
    var container = document.getElementById("cardView");
    container.innerHTML = "";

    items.forEach(function(p) {
        var card = document.createElement("div");
        card.className = "product-card";

        var top = document.createElement("div");
        top.className = "product-card-top";

        var number = document.createElement("span");
        number.className = "product-number";
        number.textContent = "PRODUCT #" + p.product_id;

        var badge = document.createElement("span");
        badge.className = "product-discount";
        badge.textContent = p.discount_percentage + "% OFF";

        top.appendChild(number);
        top.appendChild(badge);

        var name = document.createElement("h3");
        name.textContent = p.product_name;

        var original = document.createElement("p");
        original.textContent = "Original Price: " +
            formatPrice(p.original_price);

        var saving = document.createElement("p");
        saving.textContent = "You Save: " +
            formatPrice(p.discount_amount);

        var finalPrice = document.createElement("div");
        finalPrice.className = "card-final-price";
        finalPrice.textContent = formatPrice(p.final_price);

        var finalLabel = document.createElement("p");
        finalLabel.textContent = "Final Price";

        var actions = document.createElement("div");
        actions.className = "card-actions";
        actions.appendChild(createActions(p.product_id));

        card.appendChild(top);
        card.appendChild(name);
        card.appendChild(original);
        card.appendChild(saving);
        card.appendChild(finalLabel);
        card.appendChild(finalPrice);
        card.appendChild(actions);

        container.appendChild(card);
    });
}

// Switch between table and card views
function setView(view) {
    currentView = view;

    document.getElementById("tableView").style.display =
        view === "table" ? "block" : "none";

    document.getElementById("cardView").style.display =
        view === "cards" ? "grid" : "none";

    document.getElementById("tableViewBtn").classList.toggle(
        "active", view === "table"
    );

    document.getElementById("cardViewBtn").classList.toggle(
        "active", view === "cards"
    );

    loadProducts();
}

document.getElementById("tableViewBtn").addEventListener("click", function() {
    setView("table");
});

document.getElementById("cardViewBtn").addEventListener("click", function() {
    setView("cards");
});

// Search products
document.getElementById("searchInput").addEventListener("input", function() {
    loadProducts();
});

// Load and display products
function loadProducts() {
    var search = document.getElementById("searchInput").value.toLowerCase();

    var filtered = products.filter(function(p) {
        return p.product_name.toLowerCase().includes(search);
    });

    displayTable(filtered);
    displayCards(filtered);

    document.getElementById("emptyMessage").style.display =
        filtered.length === 0 ? "block" : "none";

    document.getElementById("productCount").textContent =
        products.length + (products.length === 1 ? " Product" : " Products");

    updateDashboard();
    updateFloatingBag();
    updateInsights();
}

// Dashboard statistics
function updateDashboard() {
    var totalSavings = 0;
    var totalDiscount = 0;

    products.forEach(function(p) {
        totalSavings += p.discount_amount;
        totalDiscount += p.discount_percentage;
    });

    var average = products.length > 0
        ? totalDiscount / products.length
        : 0;

    document.getElementById("totalProducts").textContent =
        products.length;

    document.getElementById("totalSavings").textContent =
        formatPrice(totalSavings);

    document.getElementById("averageDiscount").textContent =
        average.toFixed(1) + "%";
}

// Edit product
function editProduct(id) {
    var p = products.find(function(item) {
        return item.product_id === id;
    });

    if (!p) return;

    document.getElementById("product_id").value = p.product_id;
    document.getElementById("product_name").value = p.product_name;
    document.getElementById("original_price").value = p.original_price;
    document.getElementById("discount_percentage").value =
        p.discount_percentage;

    document.getElementById("saveBtn").textContent =
        "Update Product";

    calculatePreview();

    showToast("Editing " + p.product_name);

    document.getElementById("calculator").scrollIntoView({
        behavior: "smooth"
    });
}

// Delete product
function deleteProduct(id) {
    if (confirm("Are you sure you want to delete this product?")) {
        products = products.filter(function(p) {
            return p.product_id !== id;
        });

        saveProducts();
        loadProducts();

        if (Number(document.getElementById("product_id").value) === id) {
            form.reset();
            resetForm();
        }

        showToast("Product deleted successfully!");
    }
}

// Dark mode
var themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("shopTheme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    var isDark = document.body.classList.contains("dark");

    themeBtn.textContent = isDark ? "☀️" : "🌙";

    localStorage.setItem("shopTheme", isDark ? "dark" : "light");
});



// Update the floating shopping bag count
function updateFloatingBag() {
    var count = document.getElementById("floatingBagCount");
    if (count) count.textContent = products.length;
}

// Update the Savings Insights section
function updateInsights() {
    var highestDiscount = document.getElementById("highestDiscount");
    var highestDiscountName = document.getElementById("highestDiscountName");
    var biggestSaving = document.getElementById("biggestSaving");
    var biggestSavingName = document.getElementById("biggestSavingName");
    var averagePrice = document.getElementById("averagePrice");
    var savingsList = document.getElementById("savingsList");

    if (!highestDiscount || !savingsList) return;

    if (products.length === 0) {
        highestDiscount.textContent = "—";
        highestDiscountName.textContent = "Add products to see this insight.";
        biggestSaving.textContent = "₹0.00";
        biggestSavingName.textContent = "Add products to see this insight.";
        averagePrice.textContent = "₹0.00";
        savingsList.innerHTML = '<p class="insight-empty">Your product savings will appear here.</p>';
        return;
    }

    var topDiscount = products.reduce(function(best, item) {
        return item.discount_percentage > best.discount_percentage ? item : best;
    });
    var topSaving = products.reduce(function(best, item) {
        return item.discount_amount > best.discount_amount ? item : best;
    });
    var totalOriginal = products.reduce(function(sum, item) {
        return sum + item.original_price;
    }, 0);

    highestDiscount.textContent = topDiscount.discount_percentage + "%";
    highestDiscountName.textContent = topDiscount.product_name;
    biggestSaving.textContent = formatPrice(topSaving.discount_amount);
    biggestSavingName.textContent = topSaving.product_name;
    averagePrice.textContent = formatPrice(totalOriginal / products.length);

    savingsList.innerHTML = "";
    products.forEach(function(item) {
        var row = document.createElement("div");
        row.className = "savings-row";
        var name = document.createElement("span");
        name.textContent = item.product_name;
        var amount = document.createElement("span");
        amount.textContent = "Saved " + formatPrice(item.discount_amount);
        row.appendChild(name);
        row.appendChild(amount);
        savingsList.appendChild(row);
    });
}

// Choose a sample offer and fill the calculator discount field
document.querySelectorAll(".offer-card").forEach(function(button) {
    button.addEventListener("click", function() {
        var discount = button.getAttribute("data-discount");
        document.getElementById("discount_percentage").value = discount;
        calculatePreview();
        document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
        showToast(discount + "% offer applied! Enter product details.");
    });
});

// Floating shopping bag shortcut
document.getElementById("floatingBag").addEventListener("click", function() {
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

// Help panel open and close
var helpPanel = document.getElementById("helpPanel");
document.getElementById("helpBtn").addEventListener("click", function() {
    helpPanel.classList.toggle("open");
    helpPanel.setAttribute("aria-hidden", helpPanel.classList.contains("open") ? "false" : "true");
});
document.getElementById("closeHelp").addEventListener("click", function() {
    helpPanel.classList.remove("open");
    helpPanel.setAttribute("aria-hidden", "true");
});

// Back-to-top button appears after scrolling
var backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", function() {
    backToTop.style.display = window.scrollY > 350 ? "block" : "none";
});
backToTop.addEventListener("click", function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Initial loading
loadProducts();
calculatePreview();

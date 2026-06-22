/* ==========================================
   SCRIPT.JS (VERSION 2 - BEGINNER LOGIC)
   ==========================================
   This script handles the cart functionality of the store.
   It uses simple JavaScript functions, standard variables,
   and standard browser alerts (alert()) to notify the user.
   It stores items inside the browser's LocalStorage.
*/

// --- 1. LOCAL STORAGE FUNCTIONS ---

// Load cart items list from LocalStorage
function getCart() {
    var cartData = localStorage.getItem('version2_watch_cart');
    if (cartData) {
        // Convert string back to an array
        return JSON.parse(cartData);
    } else {
        // Return empty array if there is no cart data
        return [];
    }
}

// Save cart items list to LocalStorage
function saveCart(cart) {
    // Convert array to string and save it
    localStorage.setItem('version2_watch_cart', JSON.stringify(cart));
}


// --- 2. UPDATE NAVBAR BADGE COUNT ---
function updateCartCount() {
    var cart = getCart();
    var totalCount = 0;
    
    // Count the total number of items
    for (var i = 0; i < cart.length; i++) {
        totalCount += cart[i].quantity;
    }
    
    // Update the link text in the header navbar
    var cartLink = document.getElementById('cart-link');
    if (cartLink) {
        cartLink.innerText = "Cart (" + totalCount + ")";
    }
}


// --- 3. ADD WATCH TO CART ---
function addToCart(id, name, price, image) {
    var cart = getCart();
    
    // Check if the watch is already in the cart
    var found = false;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
            cart[i].quantity += 1;
            found = true;
            break;
        }
    }
    
    // If it is not in the cart, create a new item object and add it
    if (!found) {
        var item = {
            id: id,
            name: name,
            price: parseFloat(price),
            image: image,
            quantity: 1
        };
        cart.push(item);
    }
    
    // Save updated cart to LocalStorage
    saveCart(cart);
    
    // Update navbar count
    updateCartCount();
    
    // Show a simple browser alert (Standard beginner method!)
    alert(name + " has been added to your cart!");
}


// --- 4. RENDER ITEMS ON THE CART PAGE ---
function displayCart() {
    var cartTableBody = document.getElementById('cart-table-body');
    var emptyDiv = document.getElementById('empty-cart-view');
    var cartDiv = document.getElementById('cart-content-view');
    var subtotalSpan = document.getElementById('subtotal-price');
    var totalSpan = document.getElementById('total-price');
    
    // If we are not on the cart page, exit this function
    if (!cartTableBody) {
        return;
    }
    
    var cart = getCart();
    
    // Check if cart has items
    if (cart.length === 0) {
        emptyDiv.style.display = 'block';
        cartDiv.style.display = 'none';
        return;
    } else {
        emptyDiv.style.display = 'none';
        cartDiv.style.display = 'block';
    }
    
    // Clear any existing rows in the table body
    cartTableBody.innerHTML = '';
    
    var subtotal = 0;
    
    // Loop through each item in the cart and write table rows (<tr>)
    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        var totalItemPrice = item.price * item.quantity;
        subtotal += totalItemPrice;
        
        // Create table row element
        var row = document.createElement('tr');
        
        // Fill table row with item data
        row.innerHTML = `
            <td>
                <img class="cart-img" src="${item.image}" alt="${item.name}">
            </td>
            <td><strong>${item.name}</strong></td>
            <td>₹${item.price.toFixed(2)}</td>
            <td>
                <!-- Dropdown selector to change quantity -->
                <select class="qty-select" onchange="changeQuantity('${item.id}', this.value)">
                    <option value="1" ${item.quantity === 1 ? 'selected' : ''}>1</option>
                    <option value="2" ${item.quantity === 2 ? 'selected' : ''}>2</option>
                    <option value="3" ${item.quantity === 3 ? 'selected' : ''}>3</option>
                    <option value="4" ${item.quantity === 4 ? 'selected' : ''}>4</option>
                    <option value="5" ${item.quantity === 5 ? 'selected' : ''}>5</option>
                </select>
            </td>
            <td>₹${totalItemPrice.toFixed(2)}</td>
            <td>
                <!-- Button to delete item -->
                <button class="remove-btn" onclick="removeItem('${item.id}')">Remove</button>
            </td>
        `;
        
        // Append row into table body
        cartTableBody.appendChild(row);
    }
    
    // Update subtotal and total displays
    subtotalSpan.innerText = "₹" + subtotal.toFixed(2);
    totalSpan.innerText = "₹" + subtotal.toFixed(2);
}


// --- 5. CHANGE QUANTITY OF A CART ITEM ---
function changeQuantity(id, newQty) {
    var cart = getCart();
    
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
            cart[i].quantity = parseInt(newQty);
            break;
        }
    }
    
    saveCart(cart);
    updateCartCount();
    displayCart();
}


// --- 6. REMOVE A WATCH FROM THE CART ---
function removeItem(id) {
    var cart = getCart();
    var updatedCart = [];
    
    // Copy all items except the one we want to remove
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id !== id) {
            updatedCart.push(cart[i]);
        }
    }
    
    saveCart(updatedCart);
    updateCartCount();
    displayCart();
}


// --- 7. CHECKOUT BUTTON ACTION ---
function checkout() {
    alert("Thank you for your purchase from Time Watch! Your order has been placed.");
    
    // Clear cart from LocalStorage
    localStorage.removeItem('version2_watch_cart');
    
    // Refresh page structures
    updateCartCount();
    displayCart();
}


// --- 8. INITIALIZE PAGE TRIGGERS ON LOAD ---
window.onload = function() {
    // Refresh cart badge in navbar
    updateCartCount();
    
    // If we are on the cart page, render items
    displayCart();
};

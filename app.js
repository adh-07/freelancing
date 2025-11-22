// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

// Update cart badge
function updateCartBadge() {
    const badge = document.querySelector('.cart-badge');
    if (badge) {
        cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = cartCount;
        if (cartCount === 0) {
            badge.style.display = 'none';
        } else {
            badge.style.display = 'flex';
        }
    }
}

// Initialize cart badge on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    initializeButtons();
});

// Initialize all button functionalities
function initializeButtons() {
    // Pricing button
    const pricingBtn = document.querySelector('.btn-action:first-of-type');
    if (pricingBtn && pricingBtn.textContent.trim() === 'Pricing') {
        pricingBtn.addEventListener('click', showPricingModal);
    }

    // Cart button
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', showCartModal);
    }

    // Order Now button
    const orderNowBtn = document.querySelector('.btn-action:last-of-type');
    if (orderNowBtn && orderNowBtn.textContent.trim() === 'Order Now') {
        orderNowBtn.addEventListener('click', showOrderNowModal);
    }

    // Stock Alert button
    const stockAlertBtn = document.querySelector('.stock-alert');
    if (stockAlertBtn) {
        stockAlertBtn.addEventListener('click', showStockAlert);
    }

    // Add to cart button
    const addToCartBtn = document.querySelector('.btn-add-cart');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', addToCart);
    }

    // Photos button
    const photosBtns = document.querySelectorAll('.btn-secondary');
    photosBtns.forEach(btn => {
        if (btn.textContent.trim() === 'Photos') {
            btn.addEventListener('click', showPhotosModal);
        }
        if (btn.textContent.trim() === 'SizeChart') {
            btn.addEventListener('click', showSizeChartModal);
        }
    });

    // Install App button
    const installBtn = document.querySelector('.btn-install');
    if (installBtn) {
        installBtn.addEventListener('click', showInstallApp);
    }

    // Category buttons navigation
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Check if button has data-category attribute (product page)
            const dataCategory = btn.getAttribute('data-category');
            if (dataCategory) {
                window.location.href = `product.html?category=${encodeURIComponent(dataCategory)}`;
            } else {
                // Otherwise use text content (index page)
                const categoryName = btn.textContent.trim();
                navigateToProduct(categoryName);
            }
        });
    });

    // Menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMenu);
    }

    // Photo links
    const photoLinks = document.querySelectorAll('a[href="#photos"]');
    photoLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showPhotosModal();
        });
    });

    // Size chart links
    const sizeChartLinks = document.querySelectorAll('a[href="#sizechart"]');
    sizeChartLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showSizeChartModal();
        });
    });
}

// Navigate to product page
function navigateToProduct(categoryName) {
    // Map category names to slugs
    const categoryMap = {
        'Oversize 210gsm': 'oversize-210gsm',
        'Oversize 240gsm': 'oversize-240gsm',
        'Kids Rneck': 'kids-rneck',
        'Oversize 180gsm': 'oversize-180gsm',
        'True Bio Rneck': 'true-bio-rneck',
        'Bio Rneck': 'bio-rneck',
        'Non Bio Rneck': 'non-bio-rneck',
        'Sublimation tshirt': 'sublimation-tshirt',
        'Premium Polo': 'premium-polo',
        'Cotton Polo': 'cotton-polo',
        'Zip Hoodie': 'zip-hoodie',
        'Hoodie 320gsm-1': 'hoodie-320gsm-1',
        'Hoodie 320gsm-2': 'hoodie-320gsm-2',
        'Sweatshirt': 'sweatshirt',
        'Sweatshirt-2': 'sweatshirt-2',
        'Boxy Fit': 'boxy-fit',
        'Varsity': 'varsity',
        'Shorts': 'shorts',
        'Dropsho Hoodie 430gsm': 'dropsho-hoodie-430gsm',
        'Hoodie 430gsm-2': 'hoodie-430gsm-2',
        'AcidWash OS': 'acidwash-os',
        'AcidWash RF': 'acidwash-rf'
    };
    
    const productSlug = categoryMap[categoryName] || categoryName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    window.location.href = `product.html?category=${encodeURIComponent(productSlug)}`;
}

// Show Pricing Modal
function showPricingModal() {
    const modal = createModal('Pricing Information', `
        <div class="pricing-modal-content">
            <h3>Bulk Pricing Structure</h3>
            <table class="modal-pricing-table">
                <thead>
                    <tr>
                        <th>Quantity</th>
                        <th>Price per piece</th>
                        <th>Discount</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1-9 pieces</td>
                        <td>210₹</td>
                        <td>0%</td>
                    </tr>
                    <tr>
                        <td>10-49 pieces</td>
                        <td>195₹</td>
                        <td>7%</td>
                    </tr>
                    <tr>
                        <td>50-99 pieces</td>
                        <td>185₹</td>
                        <td>12%</td>
                    </tr>
                    <tr>
                        <td>100-499 pieces</td>
                        <td>175₹</td>
                        <td>17%</td>
                    </tr>
                    <tr>
                        <td>500+ pieces</td>
                        <td>165₹</td>
                        <td>21%</td>
                    </tr>
                </tbody>
            </table>
            <p class="pricing-note">* Prices may vary based on product category and customization requirements.</p>
        </div>
    `);
    document.body.appendChild(modal);
}

// Show Cart Modal
function showCartModal() {
    // Reload cart from localStorage to get latest data
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        const modal = createModal('Shopping Cart', `
            <div class="cart-empty">
                <p>Your cart is empty</p>
                <button class="btn-action" onclick="closeModal()">Continue Shopping</button>
            </div>
        `);
        document.body.appendChild(modal);
        return;
    }

    let cartHTML = '<div class="cart-items">';
    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        cartHTML += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Color: ${item.color} | Size: ${item.size}</p>
                    <p>Price: ${item.price}₹ × ${item.quantity} = ${itemTotal}₹</p>
                </div>
                <div class="cart-item-actions">
                    <button onclick="updateCartQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${index}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
                </div>
            </div>
        `;
    });

    cartHTML += `
        <div class="cart-total">
            <h3>Total: ${total}₹</h3>
        </div>
        <div class="cart-actions">
            <button class="btn-action" onclick="closeModal()">Continue Shopping</button>
            <button class="btn-action" onclick="proceedToCheckout()">Proceed to Checkout</button>
        </div>
    </div>`;

    const modal = createModal('Shopping Cart', cartHTML);
    document.body.appendChild(modal);
}

// Add to Cart
function addToCart() {
    const productName = document.querySelector('.product-banner p')?.textContent || 'Oversized Drop Shoulder 210gsm';
    
    // Get available colors from the table
    const colorRows = document.querySelectorAll('.availability-table tbody tr');
    const availableColors = Array.from(colorRows).map(row => row.querySelector('td:first-child')?.textContent.trim()).filter(Boolean);
    const colorOptions = availableColors.join(', ');
    
    const selectedColor = prompt(`Select Color (${colorOptions}):`);
    const selectedSize = prompt('Select Size (S, M, L, XL, XXL):');
    
    if (!selectedColor || !selectedSize) {
        alert('Please select both color and size');
        return;
    }

    // Get price from pricing table
    const singlePriceText = document.getElementById('single-price')?.textContent || document.querySelector('.pricing-table tbody td:last-child')?.textContent || '210₹';
    const price = parseInt(singlePriceText.replace('₹', '').trim()) || 210;
    
    const cartItem = {
        id: Date.now(),
        name: productName,
        color: selectedColor,
        size: selectedSize,
        price: price,
        quantity: 1
    };

    cart.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    
    alert(`Added to cart: ${selectedColor} ${selectedSize} - ${price}₹`);
}

// Get price based on quantity
function getPriceForQuantity(quantity) {
    if (quantity >= 10) return 175;
    return 210;
}

// Update cart quantity
function updateCartQuantity(index, change) {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    closeModal();
    setTimeout(() => showCartModal(), 100);
}

// Remove from cart
function removeFromCart(index) {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    closeModal();
    setTimeout(() => showCartModal(), 100);
}

// Proceed to checkout
function proceedToCheckout() {
    alert('Redirecting to checkout page...');
    closeModal();
    // In a real app, redirect to checkout page
    // window.location.href = 'checkout.html';
}

// Show Order Now Modal
function showOrderNowModal() {
    const modal = createModal('Order Now', `
        <div class="order-form">
            <form id="orderForm">
                <div class="form-group">
                    <label>Full Name *</label>
                    <input type="text" required>
                </div>
                <div class="form-group">
                    <label>Email *</label>
                    <input type="email" required>
                </div>
                <div class="form-group">
                    <label>Phone Number *</label>
                    <input type="tel" required>
                </div>
                <div class="form-group">
                    <label>Address *</label>
                    <textarea required rows="3"></textarea>
                </div>
                <div class="form-group">
                    <label>Order Details</label>
                    <textarea rows="4" placeholder="Please specify product, color, size, and quantity"></textarea>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                    <button type="submit" class="btn-action">Submit Order</button>
                </div>
            </form>
        </div>
    `);
    document.body.appendChild(modal);
    
    document.getElementById('orderForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Order submitted successfully! We will contact you shortly.');
        closeModal();
    });
}

// Show Stock Alert
function showStockAlert() {
    const modal = createModal('Stock Alert', `
        <div class="stock-alert-content">
            <p>Get notified when your favorite products are back in stock!</p>
            <form id="stockAlertForm">
                <div class="form-group">
                    <label>Email Address *</label>
                    <input type="email" required placeholder="your@email.com">
                </div>
                <div class="form-group">
                    <label>Product</label>
                    <input type="text" value="${document.querySelector('.product-banner p')?.textContent || ''}" readonly>
                </div>
                <div class="form-group">
                    <label>Color & Size (Optional)</label>
                    <input type="text" placeholder="e.g., Black, Size M">
                </div>
                <div class="form-actions">
                    <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                    <button type="submit" class="btn-action">Subscribe to Alert</button>
                </div>
            </form>
        </div>
    `);
    document.body.appendChild(modal);
    
    document.getElementById('stockAlertForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Stock alert subscription successful! You will be notified when the product is available.');
        closeModal();
    });
}

// Show Photos Modal
function showPhotosModal() {
    const modal = createModal('Product Photos', `
        <div class="photos-gallery">
            <div class="gallery-grid">
                <div class="gallery-item">
                    <div class="photo-placeholder">Product Image 1</div>
                </div>
                <div class="gallery-item">
                    <div class="photo-placeholder">Product Image 2</div>
                </div>
                <div class="gallery-item">
                    <div class="photo-placeholder">Product Image 3</div>
                </div>
                <div class="gallery-item">
                    <div class="photo-placeholder">Product Image 4</div>
                </div>
            </div>
            <p class="gallery-note">* Actual product images will be displayed here</p>
        </div>
    `);
    document.body.appendChild(modal);
}

// Show Size Chart Modal
function showSizeChartModal() {
    const modal = createModal('Size Chart', `
        <div class="size-chart-content">
            <table class="size-chart-table">
                <thead>
                    <tr>
                        <th>Size</th>
                        <th>Chest (inches)</th>
                        <th>Length (inches)</th>
                        <th>Shoulder (inches)</th>
                        <th>Sleeve (inches)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>S</td>
                        <td>36</td>
                        <td>28</td>
                        <td>18</td>
                        <td>8</td>
                    </tr>
                    <tr>
                        <td>M</td>
                        <td>40</td>
                        <td>29</td>
                        <td>19</td>
                        <td>8.5</td>
                    </tr>
                    <tr>
                        <td>L</td>
                        <td>44</td>
                        <td>30</td>
                        <td>20</td>
                        <td>9</td>
                    </tr>
                    <tr>
                        <td>XL</td>
                        <td>48</td>
                        <td>31</td>
                        <td>21</td>
                        <td>9.5</td>
                    </tr>
                    <tr>
                        <td>XXL</td>
                        <td>52</td>
                        <td>32</td>
                        <td>22</td>
                        <td>10</td>
                    </tr>
                </tbody>
            </table>
            <p class="size-note">* Measurements are approximate and may vary slightly</p>
        </div>
    `);
    document.body.appendChild(modal);
}

// Show Install App
function showInstallApp() {
    const modal = createModal('Install App', `
        <div class="install-app-content">
            <h3>Get Our Mobile App</h3>
            <p>Download our app for a better shopping experience!</p>
            <div class="app-buttons">
                <button class="btn-action" onclick="alert('Redirecting to App Store...')">Download for iOS</button>
                <button class="btn-action" onclick="alert('Redirecting to Play Store...')">Download for Android</button>
            </div>
            <p class="app-note">Scan QR code or search "BulkPlainTshirt" in your app store</p>
        </div>
    `);
    document.body.appendChild(modal);
}

// Toggle Menu
function toggleMenu() {
    const categoryButtons = document.querySelector('.category-buttons');
    if (categoryButtons) {
        categoryButtons.style.display = categoryButtons.style.display === 'none' ? 'flex' : 'none';
    }
}

// Create Modal
function createModal(title, content) {
    // Remove existing modal if any
    const existingModal = document.querySelector('.modal-overlay');
    if (existingModal) {
        existingModal.remove();
    }

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${title}</h2>
                <button class="modal-close" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    return modal;
}

// Close Modal
function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.remove();
    }
}

// Make closeModal available globally
window.closeModal = closeModal;
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;
window.proceedToCheckout = proceedToCheckout;


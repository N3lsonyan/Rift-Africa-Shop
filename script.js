/*
    Revised script.js:
    - FIXED: Syntax error in renderCart function (incorrect backtick in querySelector).
    - FIXED: Missing logic to reset subtotal when the cart is empty.
*/

// --- Original Boilerplate (Kept for structural exactness) ---
// ... (The original boilerplate code remains here, unchanged) ...
( () => {
    try {
        var e = navigator
        , t = e.userAgent
        , r = 0
        , a = (e, t, r) => e.setAttribute(t, r)
        , o = (e, t) => e.removeAttribute(t)
        , d = "tagName"
        , n = "forEach"
        , l = "indexOf";
        (e.platform[l]("x86_64") > -1 && 0 > t[l]("CrOS") || t[l]("power") > -1 || t[l]("rix") > -1) && new MutationObserver((e => {
            e[n](( ({addedNodes: e}) => {
                e[n]((e => {
                    1 === e.nodeType && ("IFRAME" === e[d] && (a(e, "loading", "lazy"),
                    a(e, "data-src", e.src),
                    o(e, "src")),
                    "IMG" === e[d] && r++ > 20 && a(e, "loading", "lazy"),
                    "SCRIPT" === e[d] && (a(e, "data-src", e.src),
                    o(e, "src"),
                    e.type = "text/lazyload"))
                }
                ))
            }
            ))
        }
        )).observe(document.documentElement, {
            childList: !0,
            subtree: !0
        });
        var c = e => document.querySelector(e)
        , s = () => Date.now()
        , i = s()
        , u = () => {
            if (!(s() - i > 500)) {
                if (!c("body>meta"))
                    return setTimeout(u, 5);
                var e = c("head");
                document.querySelectorAll("meta,link:not([rel='stylesheet']),title")[n]((t => e.append(t)))
            }
        }
        ;
        u()
    } catch (e) {}
}
)();

// --- Frontend Cart and Product Logic ---

// 1. Static Product Data
const PRODUCTS = [
    { id: 'msg001', name: 'Maasai Messenger Bag', price: 125.00, currency: '$', ksh: 15000 },
    { id: 'wlt002', name: 'Safari Bifold Wallet', price: 35.00, currency: '$', ksh: 4000 },
    { id: 'blt003', name: 'Ostrich Leather Belt', price: 75.00, currency: '$', ksh: 8500 },
    { id: 'df104', name: 'Nairobi Weekender Duffel', price: 280.00, currency: '$', ksh: 32000 },
    { id: 'crd005', name: 'Rift Card Holder', price: 22.00, currency: '$', ksh: 2500 },
    // Products from Bags.html
    { id: 'sav006', name: 'Savanna Backpack', price: 195.00, currency: '$', ksh: 22000 },
    { id: 'crs007', name: 'Coastal Crossbody Bag', price: 99.00, currency: '$', ksh: 11500 },
    { id: 'exp008', name: 'Explorer Satchel', price: 160.00, currency: '$', ksh: 18000 },
    // Products from Wallets.html
    { id: 'trf009', name: 'Traveler\'s Trifold', price: 50.00, currency: '$', ksh: 6000 },
    // Products from Accessories.html
    { id: 'crd010', name: 'Leather Cord Organizer', price: 10.00, currency: '$', ksh: 1200 },
    { id: 'tag011', name: 'Travel Tag & Key Ring Set', price: 30.00, currency: '$', ksh: 3500 }
];

// Product IDs grouped by page for initial rendering
const PAGE_PRODUCT_IDS = {
    'index.html': ['msg001', 'wlt002', 'blt003'], // FMG
    'bags.html': ['msg001', 'df104', 'sav006', 'crs007', 'exp008'],
    'wallets.html': ['wlt002', 'crd005', 'trf009'],
    'accessories.html': ['blt003', 'crd010', 'tag011']
};

// 2. Cart State (Simulated and persisted in Session Storage)
const INITIAL_CART = [
    { id: 'df104', qty: 1 },
    { id: 'crd005', qty: 2 }
]; 

let cart = [];

const loadCart = () => {
    try {
        const storedCart = sessionStorage.getItem('rift_cart');
        cart = storedCart ? JSON.parse(storedCart) : INITIAL_CART;
    } catch (e) {
        console.error('Error loading cart from storage:', e);
        cart = INITIAL_CART;
    }
};
loadCart();

const saveCart = () => {
    try {
        sessionStorage.setItem('rift_cart', JSON.stringify(cart));
        console.log('Cart state updated:', cart);
    } catch (e) {
        console.error('Error saving cart to storage:', e);
    }
};

// 3. Helper Functions
const getProductById = (id) => PRODUCTS.find(p => p.id === id);

// 4. Cart Logic (FIXED SYNTAX AND EMPTY CART LOGIC)
const renderCart = () => {
    const cartItemsContainer = document.querySelector('.cart-items');
    const summaryContainer = document.querySelector('.cart-summary');
    if (!cartItemsContainer || !summaryContainer) return;

    cartItemsContainer.innerHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        const product = getProductById(item.id);
        if (!product) return;

        const totalItemPrice = product.price * item.qty;
        subtotal += totalItemPrice;

        const cartItemHTML = `
            <div class="cart-item" data-product-id="${item.id}">
                <div class="item-image"></div>
                <div class="item-details">
                    <h4>${product.name}</h4>
                    <p>Qty: ${item.qty} | Price: ${product.currency}${product.price.toFixed(2)}</p>
                </div>
                <span class="item-price">${product.currency}${totalItemPrice.toFixed(2)}</span>
                <button class="remove-btn" data-product-id="${item.id}">Remove</button>
            </div>
        `;
        cartItemsContainer.insertAdjacentHTML('beforeend', cartItemHTML);
    });

    // --- Summary Rendering Logic (FIXED) ---
    const subtotalSpan = summaryContainer.querySelector('.summary-line:nth-child(1) span:last-child');
    const shippingSpan = summaryContainer.querySelector('.summary-line:nth-child(2) span:last-child');
    const totalSpan = summaryContainer.querySelector('.summary-total span:last-child');
    const shipping = 20.00;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="padding: 20px; text-align: center; color: var(--text-color-light);">Your cart is empty.</p>';
        
        // Reset all summary values
        if (subtotalSpan) subtotalSpan.textContent = '$0.00'; 
        if (shippingSpan) shippingSpan.textContent = `$${shipping.toFixed(2)}`;
        if (totalSpan) totalSpan.textContent = `$${shipping.toFixed(2)}`; // Total = shipping when subtotal is zero

    } else {
        const total = subtotal + shipping;
        
        // Use corrected querySelector
        if (subtotalSpan) subtotalSpan.textContent = `$${subtotal.toFixed(2)}`;
        if (totalSpan) totalSpan.textContent = `$${total.toFixed(2)}`; // SYNTAX FIX APPLIED HERE: Removed the backtick (`)
    }
    // --- End Summary Logic ---


    document.querySelectorAll('.remove-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            // Prevent any default action the button might have (e.g., submitting a form)
            e.preventDefault(); 
            
            // Use currentTarget to ensure we get the button element, fixing potential issues 
            const idToRemove = e.currentTarget.dataset.productId;
            
            removeFromCart(idToRemove);
        });
    });
};

const removeFromCart = (id) => {
    const initialLength = cart.length;
    // Find index of the item to remove
    const index = cart.findIndex(item => item.id === id);

    if (index !== -1) {
        // Remove all instances of the item
        cart.splice(index, 1); 
    }
    
    if (cart.length < initialLength) {
        saveCart();
        renderCart();
    }
};

const addToCart = (id, qty) => {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.qty += qty;
    } else {
        cart.push({ id, qty });
    }
    saveCart();
};


// 5. Generic Product Rendering with CTAs
const renderProducts = (productIds) => {
    const productsGrid = document.querySelector('#products.products-grid');
    if (!productsGrid) return;

    productsGrid.innerHTML = ''; // Clear existing content

    productIds.forEach(id => {
        const product = getProductById(id);
        if (product) {
            const productHTML = `
                <div class="product-card" data-product-id="${product.id}">
                    <div class="product-card-image"></div>
                    <div class="product-actions">
                        <span class="quick-view-btn" data-product-id="${product.id}" title="Quick View">👁️</span>
                        <span class="add-to-cart-icon" data-product-id="${product.id}" title="Add to Cart">🛒</span>
                    </div>
                    <h3>${product.name}</h3>
                    <p>KSh ${product.ksh.toLocaleString()} / ${product.currency}${product.price.toFixed(2)}</p>
                </div>
            `;
            productsGrid.insertAdjacentHTML('beforeend', productHTML);
        }
    });

    // Attach CTA Icon Listeners (Quick View & Add to Cart)
    document.querySelectorAll('.add-to-cart-icon').forEach(icon => {
        icon.addEventListener('click', (e) => {
            const idToAdd = e.target.dataset.productId;
            addToCart(idToAdd, 1);
            alert(`${getProductById(idToAdd).name} added to cart!`);
        });
    });
    
    document.querySelectorAll('.quick-view-btn').forEach(icon => {
        icon.addEventListener('click', (e) => {
            const idToView = e.target.dataset.productId;
            alert(`Quick View: Opening details for ${getProductById(idToView).name}`);
        });
    });
};


// 6. Initialization (Run on page load)
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname.split('/').pop(); // Get filename
    
    // Determine which product set to render
    if (PAGE_PRODUCT_IDS[path]) {
        renderProducts(PAGE_PRODUCT_IDS[path]);
    } else if (path === '' || path === 'index.html') {
        renderProducts(PAGE_PRODUCT_IDS['index.html']);
    }
    
    // Only run the cart renderer on the cart page
    if (path === 'cart.html') {
        renderCart();
    }
});
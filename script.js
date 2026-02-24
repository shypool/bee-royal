// Currency conversion: 1 EUR ≈ 110 HTG (Haitian Gourdes)
const CURRENCY_RATE = 110;
const CURRENCY_SYMBOL = 'G';

// Convert EUR to HTG
function convertToGourdes(priceInEur) {
    return Math.round(priceInEur * CURRENCY_RATE);
}

// Format price in gourdes
function formatPrice(priceInGourdes) {
    return priceInGourdes.toLocaleString('fr-HT') + ' ' + CURRENCY_SYMBOL;
}

// Products Data (prices in EUR, converted to HTG for display)
const products = [
    {
        id: 1,
        name: "Sac Chanel Classic Flap",
        category: "sac",
        price: convertToGourdes(890.00),
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
        badge: "Luxe",
        description: "Sac iconique Chanel en cuir lambskin"
    },
    {
        id: 2,
        name: "Sac Dior Saddle",
        category: "sac",
        price: convertToGourdes(750.00),
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400",
        badge: "Nouveau",
        description: "Sac Dior Saddle en cuir捶打"
    },
    {
        id: 3,
        name: "Sac Gucci Marmont Matelassé",
        category: "sac",
        price: convertToGourdes(680.00),
        image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400",
        badge: "Best-seller",
        description: "Sac Gucci GG Marmont matelassé"
    },
    {
        id: 4,
        name: "Sac Louis Vuitton Speedy",
        category: "sac",
        price: convertToGourdes(620.00),
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400",
        badge: "Classique",
        description: "Sac Louis Vuitton Speedy en toile"
    },
    {
        id: 5,
        name: "Sac Michael Kors Bedford",
        category: "sac",
        price: convertToGourdes(189.00),
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400",
        badge: null,
        description: "Sac Michael Kors cuir véritable"
    },
    {
        id: 19,
        name: "Lip Gloss MAC Glaze",
        category: "lipgloss",
        price: convertToGourdes(28.00),
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400",
        badge: "Best-seller",
        description: "Lip gloss MAC Crystal Glaze"
    },
    {
        id: 20,
        name: "Lip Gloss Fenty Beauty Gloss Bomb",
        category: "lipgloss",
        price: convertToGourdes(32.00),
        image: "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?w=400",
        badge: "Nouveau",
        description: "Fenty Beauty Gloss Bomb Universal"
    },
    {
        id: 33,
        name: "Parfum Chanel No. 5",
        category: "parfum",
        price: convertToGourdes(165.00),
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400",
        badge: "Classique",
        description: "Chanel No. 5 Eau de Parfum"
    },
    {
        id: 34,
        name: "Parfum Dior J'adore",
        category: "parfum",
        price: convertToGourdes(145.00),
        image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=400",
        badge: "Best-seller",
        description: "Dior J'adore Eau de Parfum"
    },
    {
        id: 49,
        name: "Collier Cartier Panthère",
        category: "bijoux",
        price: convertToGourdes(1250.00),
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400",
        badge: "Luxe",
        description: "Collier Cartier Panthère Edition"
    },
    {
        id: 50,
        name: "Boucles d'Oreilles Tiffany & Co",
        category: "bijoux",
        price: convertToGourdes(890.00),
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400",
        badge: "Classique",
        description: "Boucles Tiffany & Co Heart"
    },
    {
        id: 51,
        name: "Bracelet Pandora Moments",
        category: "bijoux",
        price: convertToGourdes(85.00),
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400",
        badge: "Best-seller",
        description: "Bracelet Pandora Moments Charms"
    },
    {
        id: 56,
        name: "Bague Cartier Love",
        category: "bijoux",
        price: convertToGourdes(680.00),
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400",
        badge: "Luxe",
        description: "Bague Cartier Love Or Jaune"
    },
    {
        id: 67,
        name: "Robe Gucci Florale",
        category: "vetements",
        price: convertToGourdes(450.00),
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400",
        badge: "Luxe",
        description: "Robe Gucci mousseline florale"
    },
    {
        id: 69,
        name: "Cardigan en Cachemire",
        category: "vetements",
        price: convertToGourdes(120.00),
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400",
        badge: null,
        description: "Cardigan doux et élégant"
    },
    {
        id: 70,
        name: "Jean Slim Haute Taille",
        category: "vetements",
        price: convertToGourdes(65.00),
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400",
        badge: "Best-seller",
        description: "Jean slim confort moderne"
    },
    {
        id: 72,
        name: "Blazer Chanel Tweed",
        category: "vetements",
        price: convertToGourdes(680.00),
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400",
        badge: "Luxe",
        description: "Blazer Chanel Tweed Noir"
    },
    {
        id: 74,
        name: "Manteau Max Mara",
        category: "vetements",
        price: convertToGourdes(890.00),
        image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400",
        badge: "Classique",
        description: "Manteau Max Mara Laine"
    },
    {
        id: 77,
        name: "Jupe Zara Premium",
        category: "vetements",
        price: convertToGourdes(59.90),
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0edd8?w=400",
        badge: null,
        description: "Jupe Zara Premium Cuir"
    },
    {
        id: 80,
        name: "Pantalon Jacquemus",
        category: "vetements",
        price: convertToGourdes(295.00),
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400",
        badge: "Nouveau",
        description: "Pantalon Jacquemus Le Papa"
    },
        {
        id: 83,
        name: "Package Jaune Bee Royal",
        category: "package",
        price: convertToGourdes(95.00),
        image: "package 1.jpeg",
        badge: "Nouveau",
        description: "Pochette jaune, parfum, accessoires et details Bee Royal"
    },
        {
        id: 84,
        name: "Package Rouge Luxe",
        category: "package",
        price: convertToGourdes(145.00),
        image: "package 2.jpeg",
        badge: "Best-seller",
        description: "Sac rouge, bouteille, bijoux et mini cadeaux"
    },
        {
        id: 85,
        name: "Package Rose Teddy",
        category: "package",
        price: convertToGourdes(120.00),
        image: "package 3.jpeg",
        badge: "Promo",
        description: "Panier rose ak peluche, boites surprise ak friandises"
    },
        {
        id: 86,
        name: "Package Violet Love",
        category: "package",
        price: convertToGourdes(135.00),
        image: "package 4.jpeg",
        badge: "Luxe",
        description: "Peluche coeur, parfum, creme et accessoires violets"
    },
    {
        id: 96,
        name: "Scrunchie Soie",
        category: "scrunchie",
        price: convertToGourdes(12.00),
        image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400",
        badge: null,
        description: "Scrunchie en soie naturelle"
    },
    {
        id: 97,
        name: "Lot de 3 Scrunchies",
        category: "scrunchie",
        price: convertToGourdes(24.90),
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400",
        badge: "Promo",
        description: "Set scrunchies couleurs variées"
    },
    {
        id: 104,
        name: "Sac Chloe Mini C",
        category: "sac",
        price: convertToGourdes(210.00),
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80",
        badge: "Nouveau",
        description: "Mini sac chic pour sorties"
    },
    {
        id: 105,
        name: "Sac Furla Candy",
        category: "sac",
        price: convertToGourdes(138.00),
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=500&q=80",
        badge: null,
        description: "Sac compact elegant"
    },
    {
        id: 106,
        name: "Lip Gloss Honey Shine",
        category: "lipgloss",
        price: convertToGourdes(21.00),
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=80",
        badge: "Nouveau",
        description: "Brillance naturelle longue tenue"
    },
    {
        id: 107,
        name: "Lip Gloss Rose Nude",
        category: "lipgloss",
        price: convertToGourdes(19.50),
        image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=500&q=80",
        badge: null,
        description: "Finition nude et hydratation"
    },
    {
        id: 108,
        name: "Parfum Sweet Blossom",
        category: "parfum",
        price: convertToGourdes(89.00),
        image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=500&q=80",
        badge: "Best-seller",
        description: "Notes florales et vanille"
    },
    {
        id: 109,
        name: "Parfum Midnight Rose",
        category: "parfum",
        price: convertToGourdes(98.00),
        image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=500&q=80",
        badge: "Nouveau",
        description: "Parfum sensuel pour soiree"
    },
    {
        id: 110,
        name: "Bracelet Coeur Delicat",
        category: "bijoux",
        price: convertToGourdes(42.00),
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=500&q=80",
        badge: null,
        description: "Bracelet fin avec pendentif coeur"
    },
    {
        id: 111,
        name: "Collier Etoile Rose",
        category: "bijoux",
        price: convertToGourdes(58.00),
        image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=500&q=80",
        badge: "Promo",
        description: "Collier leger pour tous les jours"
    },
    {
        id: 112,
        name: "Robe Satin Pink Glow",
        category: "vetements",
        price: convertToGourdes(110.00),
        image: "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=500&q=80",
        badge: "Nouveau",
        description: "Robe satin feminine et moderne"
    },
    {
        id: 113,
        name: "Top Chic Manches Longues",
        category: "vetements",
        price: convertToGourdes(45.00),
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=500&q=80",
        badge: null,
        description: "Top doux pour look casual chic"
    },
    {
        id: 114,
        name: "Scrunchie Satin Rose",
        category: "scrunchie",
        price: convertToGourdes(14.00),
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80",
        badge: "Nouveau",
        description: "Scrunchie satin finition premium"
    },
    {
        id: 115,
        name: "Scrunchie Duo Pastel",
        category: "scrunchie",
        price: convertToGourdes(18.00),
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=500&q=80",
        badge: "Promo",
        description: "Lot pastel doux et confortable"
    },
];

// Cart
let cart = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    updateCartCount();
});

// Render Products
function renderProducts(filter) {
    const grid = document.getElementById('productsGrid');
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);
    
    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <span class="product-category">${getCategoryName(product.category)}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${formatPrice(product.price)}</p>
                <div class="product-actions">
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-bag"></i> Ajouter
                    </button>
                    <button class="wishlist-btn" onclick="addToWishlist(${product.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Get Category Name in French
function getCategoryName(category) {
    const names = {
        sac: 'Sac à Main',
        lipgloss: 'Lip Gloss',
        scrunchie: 'Scrunchie',
        parfum: 'Parfum',
        bijoux: 'Bijoux',
        vetements: 'Vêtements',
        package: 'Package'
    };
    return names[category] || category;
}

// Filter Products
function filterProducts(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    renderProducts(category);
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    renderCartItems();
    showToast('Produit ajouté au panier!');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCartItems();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            renderCartItems();
        }
    }
}

// Update Cart Count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Render Cart Items
function renderCartItems() {
    const container = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag"></i>
                <p>Votre panier est vide</p>
            </div>
        `;
    } else {
        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">${formatPrice(item.price)}</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
        
        // Add discount info if applicable
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        const discount = calculateDiscount(total, itemCount);
        
        if (discount > 0) {
            container.innerHTML += `
                <div class="cart-discount">
                    <i class="fas fa-tag"></i>
                    <span>Rabais 5% (3+ articles, 15000G+): <strong>-${formatPrice(discount)}</strong></span>
                </div>
            `;
        }
    }
    
    updateCartTotal();
}

// Calculate Discount
function calculateDiscount(total, itemCount) {
    // If 3 or more items AND total >= 15000 G, apply 5% discount
    if (itemCount >= 3 && total >= 15000) {
        return Math.round(total * 0.05); // 5% discount
    }
    return 0;
}

// Update Cart Total
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const discount = calculateDiscount(total, itemCount);
    const finalTotal = total - discount;
    
    // Store discount for display
    window.cartDiscount = discount;
    window.cartItemCount = itemCount;
    
    document.getElementById('cartTotal').textContent = formatPrice(finalTotal);
}

// Toggle Cart
function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('active');
    document.getElementById('cartOverlay').classList.toggle('active');
}

// Add to Wishlist
function addToWishlist(productId) {
    showToast('Produit ajouté aux favoris!');
}

// Show Toast
function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMessage').textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Toggle Mobile Menu
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}

// Checkout - Redirect to WhatsApp with order details
function checkout() {
    if (cart.length === 0) {
        showToast('Votre panier est vide!');
        return;
    }
    
    // WhatsApp phone number (without + or spaces)
    const phoneNumber = '50942471650';
    
    // Build the order message
    let message = '*Nouvelle Commande - Bee Royal*\n\n';
    message += '📦 *Détails de la commande:*\n\n';
    
    let total = 0;
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        message += `${index + 1}. *${item.name}*\n`;
        message += `   Quantité: ${item.quantity}\n`;
        message += `   Prix: ${formatPrice(item.price)}/unité\n`;
        message += `   Sous-total: ${formatPrice(itemTotal)}\n\n`;
    });
    
    message += '─────────────────────\n';
    
    // Calculate discount
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const discount = calculateDiscount(total, itemCount);
    const finalTotal = total - discount;
    
    if (discount > 0) {
        message += `💰 *Sous-total: ${formatPrice(total)}*\n`;
        message += `🏷️ *Rabais 5% (3+ articles, 15000G+): -${formatPrice(discount)}*\n`;
        message += `✅ *Total après rabais: ${formatPrice(finalTotal)}*\n`;
    } else {
        message += `💰 *Total: ${formatPrice(total)}*\n`;
    }
    
    message += '─────────────────────\n\n';
    message += 'Merci pour votre commande! 🙏';
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    
    // Clear the cart
    cart = [];
    updateCartCount();
    renderCartItems();
    toggleCart();
    
    showToast('Commande envoyée sur WhatsApp!');
}

// Submit Contact Form
function submitForm(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    alert(`Merci ${name}! Votre message a été envoyé. Nous vous répondrons à ${email}`);
    document.getElementById('contactForm').reset();
}

// Subscribe Newsletter
function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input').value;
    alert(`Merci de votre inscription! ${email} sera ajouté à notre newsletter.`);
    event.target.reset();
}

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

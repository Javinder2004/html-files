// ColorShop E-commerce JavaScript
// Product database with all categories and 10 items each
const PRODUCTS = {
    mens_wear: [
        {
            id: 1,
            name: "Classic Cotton T-Shirt",
            price: 899,
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
            category: "mens_wear",
            description: "Comfortable classic cotton t-shirt perfect for everyday wear"
        },
        {
            id: 2,
            name: "Formal Business Shirt",
            price: 1899,
            image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&h=300&fit=crop",
            category: "mens_wear",
            description: "Professional business shirt for office and formal occasions"
        },
        {
            id: 3,
            name: "Slim Fit Jeans",
            price: 2499,
            image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop",
            category: "mens_wear",
            description: "Stylish slim fit jeans with perfect stretch and comfort"
        },
        {
            id: 4,
            name: "Chino Pants",
            price: 1799,
            image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop",
            category: "mens_wear",
            description: "Versatile chino pants suitable for casual and semi-formal wear"
        },
        {
            id: 5,
            name: "Polo Shirt",
            price: 1299,
            image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=300&h=300&fit=crop",
            category: "mens_wear",
            description: "Classic polo shirt with collar and button placket"
        },
        {
            id: 6,
            name: "Hooded Sweatshirt",
            price: 2199,
            image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop",
            category: "mens_wear",
            description: "Warm and cozy hooded sweatshirt for cold weather"
        },
        {
            id: 7,
            name: "Business Blazer",
            price: 4999,
            image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=300&h=300&fit=crop",
            category: "mens_wear",
            description: "Professional blazer perfect for business meetings and formal events"
        },
        {
            id: 8,
            name: "Formal Suit",
            price: 8999,
            image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=300&fit=crop",
            category: "mens_wear",
            description: "Complete formal suit with jacket and trousers"
        },
        {
            id: 9,
            name: "Casual Shorts",
            price: 999,
            image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=300&h=300&fit=crop",
            category: "mens_wear",
            description: "Comfortable casual shorts for summer and leisure activities"
        },
        {
            id: 10,
            name: "Winter Jacket",
            price: 3999,
            image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop",
            category: "mens_wear",
            description: "Warm winter jacket with insulation and weather protection"
        }
    ],
    
    womens_wear: [
        {
            id: 11,
            name: "Floral Summer Dress",
            price: 2299,
            image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=300&h=300&fit=crop",
            category: "womens_wear",
            description: "Beautiful floral dress perfect for summer occasions"
        },
        {
            id: 12,
            name: "Casual Blouse",
            price: 1599,
            image: "https://m.media-amazon.com/images/I/81LWJQHVDFL._AC_SL1500_.jpg",
            category: "womens_wear",
            description: "Elegant casual blouse for everyday wear and office"
        },
        {
            id: 13,
            name: "High-Waist Jeans",
            price: 2199,
            image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=300&fit=crop",
            category: "womens_wear",
            description: "Trendy high-waist jeans with comfortable fit"
        },
        {
            id: 14,
            name: "Mini Skirt",
            price: 1299,
            image: "https://littleboxindia.com/cdn/shop/products/High_Waist_Ruched_Ruffle_Chocolate_Brown_Skirt_1024x1024.jpg?v=1742553911",
            category: "womens_wear",
            description: "Stylish mini skirt perfect for casual outings"
        },
        {
            id: 15,
            name: "Silk Blouse",
            price: 2799,
            image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=300&h=300&fit=crop",
            category: "womens_wear",
            description: "Luxurious silk blouse for special occasions"
        },
        {
            id: 16,
            name: "Knit Cardigan",
            price: 2499,
            image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=300&h=300&fit=crop",
            category: "womens_wear",
            description: "Cozy knit cardigan perfect for layering"
        },
        {
            id: 17,
            name: "Elegant Jumpsuit",
            price: 3299,
            image: "https://i.pinimg.com/originals/d9/63/04/d96304ae10e71111ee27fe9f0fe4b0c6.png",
            category: "womens_wear",
            description: "Sophisticated jumpsuit for formal events"
        },
        {
            id: 18,
            name: "Yoga Leggings",
            price: 1199,
            image: "https://media.landmarkshops.in/cdn-cgi/image/h=831,w=615,q=85,fit=cover/max-new/1000014050306-Blue-ROYALBLUE-1000014050306_01-2100.jpg",
            category: "womens_wear",
            description: "Comfortable yoga leggings for workouts and casual wear"
        },
        {
            id: 19,
            name: "Trench Coat",
            price: 4999,
            image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=300&fit=crop",
            category: "womens_wear",
            description: "Classic trench coat for style and weather protection"
        },
        {
            id: 20,
            name: "Cashmere Sweater",
            price: 3799,
            image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=300&h=300&fit=crop",
            category: "womens_wear",
            description: "Premium cashmere sweater for ultimate comfort"
        }
    ],
    
    kids_wear: [
        {
            id: 21,
            name: "Boys Graphic Tee",
            price: 699,
            image: "https://tse2.mm.bing.net/th/id/OIP.XR-7BxHxk1GaE3fY9lmT0AHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3",
            category: "kids_wear",
            description: "Fun graphic t-shirt perfect for active boys"
        },
        {
            id: 22,
            name: "Girls Tutu Dress",
            price: 1299,
            image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=300&h=300&fit=crop",
            category: "kids_wear",
            description: "Adorable tutu dress perfect for special occasions"
        },
        {
            id: 23,
            name: "Kids Denim Jeans",
            price: 1199,
            image: "https://media.landmarkshops.in/cdn-cgi/image/h=735,w=508,q=85,fit=cover/max-new/1000016069318-Blue-LIGHTBLUE-1000016069318_01-2100.jpg",
            category: "kids_wear",
            description: "Durable denim jeans for everyday play"
        },
        {
            id: 24,
            name: "School Uniform Shirt",
            price: 899,
            image: "https://images.unsplash.com/photo-1581403341630-a6e0b9d2d257?w=300&h=300&fit=crop",
            category: "kids_wear",
            description: "Comfortable school uniform shirt"
        },
        {
            id: 25,
            name: "Cartoon Pajamas",
            price: 999,
            image: "https://i5.walmartimages.com/seo/Hello-Kitty-Spier-Pajama-Pants-Women-Valentine-Couples-Pajama-Cartoon-Plush-Pj-Pants-Cute-Valentine-Halloween-Christmas-Pants-Kawaii-Family-Pajamas-M_1a860feb-7b69-4a37-b4bf-5eced9c679fe.5f61a4f23c3b3599cebf2996692bbba6.jpeg",
            category: "kids_wear",
            description: "Cute cartoon-themed pajamas for comfortable sleep"
        },
        {
            id: 26,
            name: "Kids Hoodie",
            price: 1399,
            image: "https://m.media-amazon.com/images/I/81byiv79biL._AC_SL1500_.jpg",
            category: "kids_wear",
            description: "Warm and comfortable hoodie for children"
        },
        {
            id: 27,
            name: "Summer Shorts",
            price: 599,
            image: "https://litb-cgis.rightinthebox.com/images/640x640/202304/bps/product/inc/qnncrx1682487097007.jpg",
            category: "kids_wear",
            description: "Lightweight summer shorts for hot weather"
        },
        {
            id: 28,
            name: "Girls Pleated Skirt",
            price: 799,
            image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=300&h=300&fit=crop",
            category: "kids_wear",
            description: "Cute pleated skirt for girls"
        },
        {
            id: 29,
            name: "Baby Onesie",
            price: 499,
            image: "https://image.hm.com/assets/hm/8f/25/8f25f7acd288a7380ef4bddb0b7edb3776481c84.jpg?imwidth=1260",
            category: "kids_wear",
            description: "Soft and comfortable baby onesie"
        },
        {
            id: 30,
            name: "Winter Jacket",
            price: 1999,
            image: "https://image.hm.com/assets/hm/65/28/65281bb548b3f68f0412bdc1d8954df60e510525.jpg?imwidth=1260",
            category: "kids_wear",
            description: "Warm winter jacket to keep kids cozy"
        }
    ],
    
    watches: [
        {
            id: 31,
            name: "Smart Fitness Watch",
            price: 12999,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
            category: "watches",
            description: "Advanced fitness tracking smartwatch with heart rate monitor"
        },
        {
            id: 32,
            name: "Luxury Gold Watch",
            price: 45999,
            image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300&h=300&fit=crop",
            category: "watches",
            description: "Premium gold watch with elegant design"
        },
        {
            id: 33,
            name: "Sports Chronograph",
            price: 8999,
            image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=300&h=300&fit=crop",
            category: "watches",
            description: "Professional sports chronograph with multiple timers"
        },
        {
            id: 34,
            name: "Digital LED Watch",
            price: 2999,
            image: "https://m.media-amazon.com/images/I/61vLQG7t21L.jpg",
            category: "watches",
            description: "Modern digital LED watch with multiple features"
        },
        {
            id: 35,
            name: "Classic Analog Watch",
            price: 5999,
            image: "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=300&h=300&fit=crop",
            category: "watches",
            description: "Timeless analog watch with leather strap"
        },
        {
            id: 36,
            name: "Fashion Designer Watch",
            price: 15999,
            image: "https://tse4.mm.bing.net/th/id/OIP.GMMXAXWq9E7PupEnTbYfHQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
            category: "watches",
            description: "Trendy designer watch with unique styling"
        },
        {
            id: 37,
            name: "Kids Cartoon Watch",
            price: 1499,
            image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=300&h=300&fit=crop",
            category: "watches",
            description: "Fun cartoon-themed watch perfect for children"
        },
        {
            id: 38,
            name: "Vintage Mechanical",
            price: 22999,
            image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=300&h=300&fit=crop",
            category: "watches",
            description: "Classic mechanical watch with vintage appeal"
        },
        {
            id: 39,
            name: "Dive Watch",
            price: 18999,
            image: "https://tse3.mm.bing.net/th/id/OIP.i21sNCyUUgZovH6Ezu2AkAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
            category: "watches",
            description: "Professional dive watch with water resistance"
        },
        {
            id: 40,
            name: "Chronograph Racing",
            price: 35999,
            image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=300&h=300&fit=crop",
            category: "watches",
            description: "Racing-inspired chronograph with precision timing"
        }
    ],
    
    home: [
        {
            id: 41,
            name: "Cotton Bed Sheets",
            price: 1999,
            image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300&h=300&fit=crop",
            category: "home",
            description: "Soft cotton bed sheets for comfortable sleep"
        },
        {
            id: 42,
            name: "Blackout Curtains",
            price: 2499,
            image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop",
            category: "home",
            description: "Room darkening blackout curtains for better sleep"
        },
        {
            id: 43,
            name: "Decorative Cushions",
            price: 899,
            image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop",
            category: "home",
            description: "Beautiful decorative cushions to enhance your living space"
        },
        {
            id: 44,
            name: "Persian Area Rug",
            price: 4999,
            image: "https://th.bing.com/th/id/OPAC.wYzQXeMQ0cCdYA474C474?w=592&h=550&o=5&dpr=1.3&pid=21.1",
            category: "home",
            description: "Elegant Persian-style area rug for your home"
        },
        {
            id: 45,
            name: "Abstract Wall Art",
            price: 3499,
            image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=300&fit=crop",
            category: "home",
            description: "Modern abstract wall art to decorate your space"
        },
        {
            id: 46,
            name: "Modern Table Lamp",
            price: 2799,
            image: "https://tse3.mm.bing.net/th/id/OIP.y5MB7o3TTLRo6v3mGJnwhQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
            category: "home",
            description: "Stylish modern table lamp with adjustable lighting"
        },
        {
            id: 47,
            name: "Ceramic Vase",
            price: 1299,
            image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQb1y2a1SbVbxvTAnGlmRMkddYjw5oJ-RgJb2_t8TEDbJqZ5qWZRmQVHXaiLI_59ggmlSsfH0xkJpeHkbjA9ngkl3SZ5P4I3upiIggLV518p47jdotp1Why6w",
            category: "home",
            description: "Elegant ceramic vase for flowers and decoration"
        },
        {
            id: 48,
            name: "Scented Candles Set",
            price: 999,
            image: "https://m.media-amazon.com/images/I/71o7bT4J-AL._AC_.jpg",
            category: "home",
            description: "Aromatic scented candles set for relaxation"
        },
        {
            id: 49,
            name: "Photo Frame Set",
            price: 1599,
            image: "https://images.unsplash.com/photo-1580618432485-1e08c5039909?w=300&h=300&fit=crop",
            category: "home",
            description: "Beautiful photo frames to display your memories"
        },
        {
            id: 50,
            name: "Decorative Plant Pot",
            price: 799,
            image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300&h=300&fit=crop",
            category: "home",
            description: "Stylish plant pot for your indoor plants"
        }
    ],
    
    sale: [
        {
            id: 51,
            name: "Classic Cotton T-Shirt",
            price: 599,
            originalPrice: 899,
            discount: 33,
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
            category: "sale",
            description: "Comfortable classic cotton t-shirt perfect for everyday wear - ON SALE!"
        },
        {
            id: 52,
            name: "Floral Summer Dress",
            price: 1599,
            originalPrice: 2299,
            discount: 30,
            image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=300&h=300&fit=crop",
            category: "sale",
            description: "Beautiful floral dress perfect for summer occasions - ON SALE!"
        },
        {
            id: 53,
            name: "Boys Graphic Tee",
            price: 449,
            originalPrice: 699,
            discount: 36,
            image: "https://tse2.mm.bing.net/th/id/OIP.XR-7BxHxk1GaE3fY9lmT0AHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3",
            category: "sale",
            description: "Fun graphic t-shirt perfect for active boys - ON SALE!"
        },
        {
            id: 54,
            name: "Digital LED Watch",
            price: 1999,
            originalPrice: 2999,
            discount: 33,
            image: "https://m.media-amazon.com/images/I/61vLQG7t21L.jpg",
            category: "sale",
            description: "Modern digital LED watch with multiple features - ON SALE!"
        },
        {
            id: 55,
            name: "Decorative Cushions",
            price: 599,
            originalPrice: 899,
            discount: 33,
            image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop",
            category: "sale",
            description: "Beautiful decorative cushions to enhance your living space - ON SALE!"
        },
        {
            id: 56,
            name: "Polo Shirt",
            price: 899,
            originalPrice: 1299,
            discount: 31,
            image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=300&h=300&fit=crop",
            category: "sale",
            description: "Classic polo shirt with collar and button placket - ON SALE!"
        },
        {
            id: 57,
            name: "Mini Skirt",
            price: 899,
            originalPrice: 1299,
            discount: 31,
            image: "https://littleboxindia.com/cdn/shop/products/High_Waist_Ruched_Ruffle_Chocolate_Brown_Skirt_1024x1024.jpg?v=1742553911",
            category: "sale",
            description: "Stylish mini skirt perfect for casual outings - ON SALE!"
        },
        {
            id: 58,
            name: "Kids Cartoon Watch",
            price: 999,
            originalPrice: 1499,
            discount: 33,
            image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=300&h=300&fit=crop",
            category: "sale",
            description: "Fun cartoon-themed watch perfect for children - ON SALE!"
        },
        {
            id: 59,
            name: "Scented Candles Set",
            price: 699,
            originalPrice: 999,
            discount: 30,
            image: "https://m.media-amazon.com/images/I/71o7bT4J-AL._AC_.jpg",
            category: "sale",
            description: "Aromatic scented candles set for relaxation - ON SALE!"
        },
        {
            id: 60,
            name: "Casual Shorts",
            price: 699,
            originalPrice: 999,
            discount: 30,
            image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=300&h=300&fit=crop",
            category: "sale",
            description: "Comfortable casual shorts for summer and leisure activities - ON SALE!"
        }
    ]
};

// Application state
let currentCategory = 'all';
let currentSearchQuery = '';
let cart = JSON.parse(localStorage.getItem('colorShopCart')) || [];

// DOM elements
const productsGrid = document.getElementById('productsGrid');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const searchInput = document.getElementById('searchInput');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    displayProducts();
    updateCartCount();
});

// Event Listeners
function initializeEventListeners() {
    // Category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            setActiveCategory(this);
            currentCategory = category;
            displayProducts();
        });
    });

    // Search functionality
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // Cart button
    document.getElementById('cartBtn').addEventListener('click', openCartModal);

    // Explore button
    document.getElementById('exploreBtn').addEventListener('click', function() {
        currentCategory = 'all';
        currentSearchQuery = '';
        searchInput.value = '';
        setActiveCategory(document.querySelector('.category-btn[data-category="all"]'));
        displayProducts();
    });

    // Checkout button
    document.getElementById('checkoutBtn').addEventListener('click', handleCheckout);

    // Close modals when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeCartModal();
            closeProductModal();
        }
    });
}

// Category management
function setActiveCategory(activeBtn) {
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    activeBtn.classList.add('active');
}

// Search functionality
function handleSearch() {
    currentSearchQuery = searchInput.value.trim().toLowerCase();
    displayProducts();
}

// Product display
function displayProducts() {
    let productsToShow = [];

    if (currentCategory === 'all') {
        // Show all products from all categories
        Object.values(PRODUCTS).forEach(categoryProducts => {
            productsToShow = productsToShow.concat(categoryProducts);
        });
    } else {
        // Show products from specific category
        productsToShow = PRODUCTS[currentCategory] || [];
    }

    // Filter by search query if exists
    if (currentSearchQuery) {
        productsToShow = productsToShow.filter(product => 
            product.name.toLowerCase().includes(currentSearchQuery) ||
            product.description.toLowerCase().includes(currentSearchQuery)
        );
    }

    // Clear the grid
    productsGrid.innerHTML = '';

    // Display products
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });

    // Show message if no products found
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<p style="text-align: center; color: white; font-size: 1.2rem; grid-column: 1 / -1;">No products found matching your criteria.</p>';
    }
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    let priceHTML = `<div class="product-price">₹${product.price}</div>`;
    
    // Add original price and discount for sale items
    if (product.originalPrice) {
        priceHTML = `
            <div class="product-price">
                ₹${product.price}
                <span class="original-price">₹${product.originalPrice}</span>
                <span class="discount-badge">${product.discount}% OFF</span>
            </div>
        `;
    }

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
        <div class="product-name">${product.name}</div>
        ${priceHTML}
        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    return card;
}

// Cart functionality
function addToCart(productId) {
    // Find the product across all categories
    let product = null;
    for (const category in PRODUCTS) {
        product = PRODUCTS[category].find(p => p.id === productId);
        if (product) break;
    }

    if (product) {
        cart.push({...product, cartId: Date.now()});
        localStorage.setItem('colorShopCart', JSON.stringify(cart));
        updateCartCount();
        showAddedToCartMessage(product.name);
    }
}

function removeFromCart(cartId) {
    cart = cart.filter(item => item.cartId !== cartId);
    localStorage.setItem('colorShopCart', JSON.stringify(cart));
    updateCartCount();
    displayCartItems();
}

function updateCartCount() {
    cartCount.textContent = cart.length;
}

function showAddedToCartMessage(productName) {
    // Create and show a temporary message
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #667eea, #764ba2);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 1001;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        font-weight: 600;
    `;
    message.textContent = `${productName} added to cart!`;
    document.body.appendChild(message);

    setTimeout(() => {
        message.remove();
    }, 3000);
}

// Cart Modal
function openCartModal() {
    cartModal.classList.remove('hidden');
    displayCartItems();
}

function closeCartModal() {
    cartModal.classList.add('hidden');
}

function displayCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 20px; color: #666;">Your cart is empty</p>';
        cartTotal.textContent = '0';
        return;
    }

    let total = 0;
    cartItems.innerHTML = '';

    cart.forEach(item => {
        total += item.price;
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price}</div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.cartId})">Remove</button>
        `;
        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = total.toLocaleString();
}

function handleCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const itemCount = cart.length;
    
    alert(`Thank you for your purchase!\n\nItems: ${itemCount}\nTotal: ₹${total.toLocaleString()}\n\nYour order will be processed shortly.`);
    
    // Clear cart after checkout
    cart = [];
    localStorage.setItem('colorShopCart', JSON.stringify(cart));
    updateCartCount();
    closeCartModal();
}

// Product Modal (for future enhancement)
function closeProductModal() {
    document.getElementById('productModal').classList.add('hidden');
}

// Utility functions
function formatPrice(price) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(price);
}
// Product Data - 3 products per collection with unique, relevant images
const products = {
    designer: [
        {
            name: "Royal Embroidered Gown",
            collection: "Designer Collection",
            description: "Exquisite evening gown featuring intricate hand-embroidered details with premium silk fabric. Perfect for formal events and special occasions. The flowing silhouette creates a regal appearance.",
            price: "PKR 15,000",
            priceValue: 15000,
            fabric: "Premium Silk with Hand Embroidery",
            care: "Dry clean only",
            availability: "In Stock",
            image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800"
        },
        {
            name: "Luxury Velvet Suite",
            collection: "Designer Collection",
            description: "Stunning velvet ensemble with contemporary design and traditional embellishments. Features premium quality fabric and expert craftsmanship for a sophisticated look.",
            price: "PKR 12,000",
            priceValue: 12000,
            fabric: "Premium Velvet with Sequin Work",
            care: "Dry clean recommended",
            availability: "Limited Stock",
            image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800"
        },
        {
            name: "Haute Couture Maxi",
            collection: "Designer Collection",
            description: "Designer maxi dress with exclusive prints and modern cuts. Features flowing fabric that drapes beautifully, perfect for evening parties and formal gatherings.",
            price: "PKR 8,000",
            priceValue: 8000,
            fabric: "Chiffon with Digital Print",
            care: "Hand wash recommended",
            availability: "In Stock",
            image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800"
        }
    ],
    branded: [
        {
            name: "Premium Casual Ensemble",
            collection: "Branded Wear Collection",
            description: "Stylish casual wear from international brands featuring contemporary design and comfortable fit. Perfect for everyday elegance and casual outings.",
            price: "PKR 16,000",
            priceValue: 16000,
            fabric: "Cotton-Linen Blend",
            care: "Machine washable",
            availability: "In Stock",
            image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800"
        },
        {
            name: "Smart Formal Wear",
            collection: "Branded Wear Collection",
            description: "Professional branded outfit perfect for office and business meetings. Features tailored fit and premium finishing with modern design elements.",
            price: "PKR 25,000",
            priceValue: 25000,
            fabric: "Wool Blend with Stretch",
            care: "Dry clean recommended",
            availability: "In Stock",
            image: "https://images.unsplash.com/photo-1673180608353-63292b332e84?q=80&w=688"
        },
        {
            name: "Summer Chic",
            collection: "Branded Wear Collection",
            description: "Light and breezy summer wear from premium brands. Features breathable fabric and trendy designs perfect for warm weather styling.",
            price: "PKR 15,000",
            priceValue: 15000,
            fabric: "100% Organic Cotton",
            care: "Machine washable",
            availability: "In Stock",
            image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800"
        }
    ],
    unstitched: [
        {
            name: "Premium Lawn Suite",
            collection: "Unstitched Garments Collection",
            description: "High-quality lawn fabric with exclusive digital prints. Three-piece unstitched set includes dupatta and bottom fabric. Customize to your perfect fit.",
            price: "PKR 8,500",
            priceValue: 8500,
            fabric: "Premium Lawn with Digital Print",
            care: "Hand wash recommended",
            availability: "In Stock",
            image: "https://images.unsplash.com/photo-1658440538229-66b09c9d5044?q=80&w=716&auto=format&fit=crop"
        },
        {
            name: "Luxury Chiffon Collection",
            collection: "Unstitched Garments Collection",
            description: "Elegant chiffon unstitched fabric with beautiful embroidery work. Perfect for creating custom formal wear with your choice of stitching style.",
            price: "PKR 12,000",
            priceValue: 12000,
            fabric: "Chiffon with Embroidery",
            care: "Dry clean recommended",
            availability: "Limited Stock",
            image: "https://images.unsplash.com/photo-1750603247133-1fd1b4e4aca4?q=80&w=687"
        },
        {
            name: "Cotton Printed Suite",
            collection: "Unstitched Garments Collection",
            description: "Comfortable cotton fabric with vibrant prints. Ideal for casual and semi-formal wear. Three-piece set with matching dupatta and trousers fabric.",
            price: "PKR 6,500",
            priceValue: 6500,
            fabric: "100% Cotton with Print",
            care: "Machine washable",
            availability: "In Stock",
            image: "https://images.unsplash.com/photo-1649899052132-f1f17bbae3bb?q=80&w=722&auto=format&fit=crop&"
        }
    ],
    accessories: [
        {
            name: "Designer Leather Handbag",
            collection: "Accessories Collection",
            description: "Premium leather handbag with elegant design and spacious interior. Features multiple compartments and adjustable strap. Perfect accessory for any outfit.",
            price: "PKR 17,000",
            priceValue: 17000,
            fabric: "Genuine Italian Leather",
            care: "Professional cleaning recommended",
            availability: "In Stock",
            image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800"
        },
        {
            name: "Luxury Jewelry Set",
            collection: "Accessories Collection",
            description: "Exquisite jewelry set featuring necklace, earrings, and bracelet. Crafted with premium materials and elegant design suitable for formal occasions.",
            price: "PKR 13,000",
            priceValue: 13000,
            fabric: "Gold Plated with Stones",
            care: "Store in dry place",
            availability: "Limited Edition",
            image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800"
        },
        {
            name: "Embroidered Clutch",
            collection: "Accessories Collection",
            description: "Handcrafted embroidered clutch perfect for evening events. Features intricate beadwork and premium fabric with secure magnetic closure.",
            price: "PKR 12,000",
            priceValue: 12000,
            fabric: "Velvet with Beadwork",
            care: "Spot clean only",
            availability: "In Stock",
            image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800"
        }
    ]
};

let currentProductIndex = 0;
let currentCollection = 'designer';
let currentQuantity = 1;
let selectedRating = 0;
let cart = [];
let allProducts = [];

// Generate product cards for each collection
function generateProductCards() {
    // Designer Collection
    const designerContainer = $('#designerCollection');
    products.designer.forEach((product, index) => {
        designerContainer.append(createProductCard(product, 'designer', index));
        allProducts.push({...product, collectionType: 'designer', index});
    });

    // Branded Collection
    const brandedContainer = $('#brandedCollection');
    products.branded.forEach((product, index) => {
        brandedContainer.append(createProductCard(product, 'branded', index));
        allProducts.push({...product, collectionType: 'branded', index});
    });

    // Unstitched Collection
    const unstitchedContainer = $('#unstitchedCollection');
    products.unstitched.forEach((product, index) => {
        unstitchedContainer.append(createProductCard(product, 'unstitched', index));
        allProducts.push({...product, collectionType: 'unstitched', index});
    });

    // Accessories Collection
    const accessoriesContainer = $('#accessoriesCollection');
    products.accessories.forEach((product, index) => {
        accessoriesContainer.append(createProductCard(product, 'accessories', index));
        allProducts.push({...product, collectionType: 'accessories', index});
    });
}

function createProductCard(product, collection, index) {
    const badge = ['New Arrival', 'Trending', 'Premium', 'Hot', 'Bestseller', 'Exclusive'][Math.floor(Math.random() * 6)];

    return `
        <div class="col-md-4 col-sm-6">
            <div class="product-card" data-collection="${collection}" data-index="${index}">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <span class="product-badge">${badge}</span>
                </div>
                <div class="product-info">
                    <p class="product-designer">${product.collection}</p>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description.substring(0, 80)}...</p>
                    <p class="product-price">${product.price}</p>
                </div>
            </div>
        </div>
    `;
}

// Generate comparison checkboxes
function generateCompareCheckboxes() {
    const container = $('#compareSelector');
    Object.keys(products).forEach(collection => {
        products[collection].forEach((product, index) => {
            container.append(`
                <label class="compare-checkbox">
                    <input type="checkbox" value="${collection}-${index}" class="compare-check">
                    <span>${product.name}</span>
                </label>
            `);
        });
    });
}

// Compare products
function compareProducts() {
    const selected = [];
    $('.compare-check:checked').each(function() {
        const [collection, index] = $(this).val().split('-');
        selected.push({
            collection: collection,
            index: parseInt(index),
            product: products[collection][parseInt(index)]
        });
    });

    if (selected.length < 2) {
        alert('Please select at least 2 products to compare');
        return;
    }

    if (selected.length > 4) {
        alert('You can compare maximum 4 products at a time');
        return;
    }

    const table = $('#comparisonTable');
    const tbody = $('#comparisonBody');
    tbody.empty();

    // Update headers
    const thead = table.find('thead tr');
    thead.find('th:not(:first)').remove();
    selected.forEach(item => {
        thead.append(`<th>${item.product.name}</th>`);
    });

    // Add comparison rows
    const features = ['Collection', 'Price Range', 'Fabric Type', 'Availability', 'Care Instructions'];
    const productKeys = ['collection', 'price', 'fabric', 'availability', 'care'];

    features.forEach((feature, i) => {
        let row = `<tr><td><strong>${feature}</strong></td>`;
        selected.forEach(item => {
            row += `<td>${item.product[productKeys[i]]}</td>`;
        });
        row += '</tr>';
        tbody.append(row);
    });

    table.addClass('active');
    table[0].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Open product modal
$(document).on('click', '.product-card', function() {
    const collection = $(this).data('collection');
    const index = $(this).data('index');

    currentCollection = collection;
    currentProductIndex = index;
    currentQuantity = 1;

    openProductModal(products[collection][index]);
});

function openProductModal(product) {
    $('#modalImage').attr('src', product.image);
    $('#modalDesigner').text(product.collection);
    $('#modalProductName').text(product.name);
    $('#modalDescription').text(product.description);
    $('#modalFabric').text(product.fabric);
    $('#modalCare').text(product.care);
    $('#modalAvailability').text(product.availability);
    $('#modalPrice').text(product.price);
    $('#qtyValue').text(currentQuantity);

    // Reset rating
    selectedRating = 0;
    $('.star').removeClass('active');
    $('#ratingText').text('Rate this product');

    $('#productModal').fadeIn();
}

// Close modal
$('#closeModal, .product-modal').click(function(e) {
    if (e.target === this) {
        $('#productModal').fadeOut();
    }
});

// Rating System
$(document).on('click', '.star', function() {
    selectedRating = $(this).data('rating');
    $('.star').removeClass('active');

    for (let i = 1; i <= selectedRating; i++) {
        $(`.star[data-rating="${i}"]`).addClass('active');
    }

    $('#ratingText').text(`Rated ${selectedRating} out of 5`);
});

// Quantity Controls
$('#increaseQty').click(function() {
    currentQuantity++;
    $('#qtyValue').text(currentQuantity);
});

$('#decreaseQty').click(function() {
    if (currentQuantity > 1) {
        currentQuantity--;
        $('#qtyValue').text(currentQuantity);
    }
});

// Add to Cart Functionality
$('#addToCartBtn').click(function() {
    const product = products[currentCollection][currentProductIndex];

    const cartItem = {
        name: product.name,
        price: product.price,
        priceValue: product.priceValue,
        image: product.image,
        quantity: currentQuantity,
        collection: product.collection
    };

    // Check if product already exists in cart
    const existingIndex = cart.findIndex(item => item.name === cartItem.name);

    if (existingIndex !== -1) {
        cart[existingIndex].quantity += currentQuantity;
    } else {
        cart.push(cartItem);
    }

    updateCart();
    $('#productModal').fadeOut();

    // Show brief notification
    showToast('Product added to cart!');
});

// Search Functionality
$('#heroSearchInput').on('input', function() {
    const searchTerm = $(this).val().toLowerCase().trim();
    const dropdown = $('#searchDropdown');

    if (searchTerm.length === 0) {
        dropdown.removeClass('active');
        return;
    }

    const results = allProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.collection.toLowerCase().includes(searchTerm)
    );

    if (results.length > 0) {
        dropdown.html('');
        results.slice(0, 5).forEach(product => {
            dropdown.append(`
                <div class="search-result-item" data-collection="${product.collectionType}" data-index="${product.index}">
                    <img src="${product.image}" alt="${product.name}" class="search-result-img">
                    <div class="search-result-info">
                        <h5>${product.name}</h5>
                        <p>${product.collection} - ${product.price}</p>
                    </div>
                </div>
            `);
        });
        dropdown.addClass('active');
    } else {
        dropdown.html('<div class="search-result-item"><div class="search-result-info"><p>No products found</p></div></div>');
        dropdown.addClass('active');
    }
});

// Click on search result
$(document).on('click', '.search-result-item', function() {
    const collection = $(this).data('collection');
    const index = $(this).data('index');

    if (collection && index !== undefined) {
        currentCollection = collection;
        currentProductIndex = index;
        currentQuantity = 1;

        openProductModal(products[collection][index]);
        $('#searchDropdown').removeClass('active');
        $('#heroSearchInput').val('');
    }
});

// Close search dropdown when clicking outside
$(document).click(function(e) {
    if (!$(e.target).closest('.search-wrapper').length) {
        $('#searchDropdown').removeClass('active');
    }
});

// Cart Icon Click
$('#cartIcon').click(function(e) {
    e.preventDefault();
    $('#cartSidebar').addClass('active');
    $('#cartOverlay').addClass('active');
    $('body').css('overflow', 'hidden');
});

// Close Cart
$('#closeCart, #cartOverlay').click(function() {
    $('#cartSidebar').removeClass('active');
    $('#cartOverlay').removeClass('active');
    $('body').css('overflow', 'auto');
});

// Update Cart Display
function updateCart() {
    const cartItemsContainer = $('#cartItems');
    const cartCount = $('#cartCount');
    const cartTotal = $('#cartTotal');

    if (cart.length === 0) {
        cartItemsContainer.html('<p class="empty-cart">Your cart is empty</p>');
        cartCount.text('0');
        cartTotal.text('PKR 0');
        $('#checkoutBtn').prop('disabled', true);
        return;
    }

    let total = 0;
    let itemsHTML = '';

    cart.forEach((item, index) => {
        const itemTotal = item.priceValue * item.quantity;
        total += itemTotal;

        itemsHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h5>${item.name}</h5>
                    <p>${item.collection}</p>
                    <p>Quantity: ${item.quantity}</p>
                    <p class="cart-item-price">PKR ${itemTotal.toLocaleString()}</p>
                </div>
                <button class="cart-item-remove" data-index="${index}">&times;</button>
            </div>
        `;
    });

    cartItemsContainer.html(itemsHTML);
    cartCount.text(cart.length);
    cartTotal.text(`PKR ${total.toLocaleString()}`);
    $('#checkoutBtn').prop('disabled', false);
}

// Remove item from cart
$(document).on('click', '.cart-item-remove', function() {
    const index = $(this).data('index');
    cart.splice(index, 1);
    updateCart();
});

// Checkout
$('#checkoutBtn').click(function() {
    if (cart.length === 0) return;

    // Close cart
    $('#cartSidebar').removeClass('active');
    $('#cartOverlay').removeClass('active');

    // Show notification
    $('#checkoutNotification').addClass('active');

    // Clear cart
    setTimeout(() => {
        cart = [];
        updateCart();
        $('#checkoutNotification').removeClass('active');
        $('body').css('overflow', 'auto');
    }, 3000);
});

// Toast notification
function showToast(message) {
    const toast = $('<div class="toast-notification">' + message + '</div>');
    $('body').append(toast);

    setTimeout(() => {
        toast.addClass('show');
    }, 100);

    setTimeout(() => {
        toast.removeClass('show');
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// Navbar scroll effect
$(window).scroll(function() {
    if ($(this).scrollTop() > 50) {
        $('.navbar').addClass('scrolled');
    } else {
        $('.navbar').removeClass('scrolled');
    }

    // Back to top button
    if ($(this).scrollTop() > 300) {
        $('.back-to-top').css('display', 'flex');
    } else {
        $('.back-to-top').hide();
    }
});

// Back to top functionality
$('.back-to-top').click(function() {
    $('html, body').animate({ scrollTop: 0 }, 800);
});

// Smooth scrolling for navigation links
$('.nav-link').click(function(e) {
    const href = $(this).attr('href');

    if (href.startsWith('#') && href !== '#') {
        e.preventDefault();
        const target = $(href);

        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }

        // Close mobile menu if open
        $('.navbar-collapse').collapse('hide');
    }
});

// Scroll indicator
$('.scroll-indicator').click(function() {
    $('html, body').animate({
        scrollTop: $(window).height()
    }, 800);
});

// Section visibility on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Initialize on page load
$(document).ready(function() {
    generateProductCards();
    generateCompareCheckboxes();
    updateCart();

    // Make first section visible immediately
    $('#collections').addClass('visible');
});

// Add toast notification styles dynamically
const toastStyles = `
<style>
.toast-notification {
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: linear-gradient(135deg, var(--dark-pink), var(--primary-pink));
    color: white;
    padding: 1rem 2rem;
    border-radius: 50px;
    box-shadow: 0 8px 25px rgba(255, 105, 180, 0.3);
    z-index: 10002;
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.3s ease;
    font-weight: 600;
}

.toast-notification.show {
    opacity: 1;
    transform: translateY(0);
}
</style>
`;

$('head').append(toastStyles);
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const mobileOverlay = document.querySelector(".mobile-overlay");

function toggleMobileNav() {
    navMenu.classList.toggle("active");
    mobileOverlay.classList.toggle("active");
}

hamburger.addEventListener("click", toggleMobileNav);
mobileOverlay.addEventListener("click", toggleMobileNav);

// Main Product Images
const mainImg = document.querySelector(".main-img");
const thumbnails = document.querySelectorAll(".thumb");

// Only open lightbox on desktop
mainImg.addEventListener("click", () => {
    if (window.innerWidth > 768) {
        const lightBox = document.querySelector(".lightbox");
        lightBox.style.display = "flex";
    }
});

// Thumbnail switching for main product
function handleMainImageSwitch() {
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener("click", () => {
            // Update main image
            mainImg.src = thumbnail.dataset.large;
            
            // Update active state
            thumbnails.forEach(t => t.classList.remove("active"));
            thumbnail.classList.add("active");
        });
    });
}

handleMainImageSwitch();

// Lightbox functionality
const lightbox = document.querySelector(".lightbox");
const closeLightBox = document.querySelector(".close-lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const lightboxThumbnails = document.querySelectorAll(".lightbox-thumb");
const leftArrow = document.querySelector(".navigate-left");
const rightArrow = document.querySelector(".navigate-right");

let currentLightboxIndex = 0;

function updateLightboxImage(index) {
    // Update main lightbox image
    lightboxImg.src = lightboxThumbnails[index].dataset.large;
    
    // Remove active class from all lightbox thumbnails
    lightboxThumbnails.forEach(t => t.classList.remove("active"));
    
    // Add active class to current thumbnail
    lightboxThumbnails[index].classList.add("active");
    
    currentLightboxIndex = index;
}

// Lightbox thumbnail clicks
lightboxThumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener("click", () => {
        updateLightboxImage(index);
    });
});

// Lightbox navigation arrows
leftArrow.addEventListener("click", () => {
    if (currentLightboxIndex > 0) {
        currentLightboxIndex--;
    } else {
        currentLightboxIndex = lightboxThumbnails.length - 1;
    }
    updateLightboxImage(currentLightboxIndex);
});

rightArrow.addEventListener("click", () => {
    if (currentLightboxIndex < lightboxThumbnails.length - 1) {
        currentLightboxIndex++;
    } else {
        currentLightboxIndex = 0;
    }
    updateLightboxImage(currentLightboxIndex);
});

// Close lightbox
closeLightBox.addEventListener("click", () => {
    lightbox.style.display = "none";
});

// Close lightbox on overlay click
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }
});

// Initialize lightbox
updateLightboxImage(0);

// Cart functionality
const cart = [];
let cartCount = 0;

const plusBtn = document.querySelector(".plus");
const minusBtn = document.querySelector(".minus");
const quantityCounter = document.querySelector(".qty");
const addToCartBtn = document.querySelector(".add-to-cart");
const cartIcon = document.querySelector(".cart-icon");
const cartContainer = document.querySelector(".cart-container");
const cartBadge = document.querySelector(".cart-badge");

let currentQuantity = 0;

// Quantity controls
plusBtn.addEventListener("click", () => {
    currentQuantity++;
    quantityCounter.textContent = currentQuantity;
});

minusBtn.addEventListener("click", () => {
    if (currentQuantity > 0) {
        currentQuantity--;
        quantityCounter.textContent = currentQuantity;
    }
});

// Cart rendering
function renderCart() {
    const cartContent = document.querySelector(".cart-content") || createCartContent();
    
    if (cart.length === 0) {
        cartContent.innerHTML = '<p class="empty-cart-message">Your cart is empty</p>';
    } else {
        let cartHTML = '';
        cart.forEach((item, index) => {
            const totalPrice = (item.price * item.quantity).toFixed(2);
            cartHTML += `
                <div class="itemContainer">
                    <div class="item-image-container">
                        <img src="${item.img}" alt="${item.name}" class="item-image">
                    </div>
                    <div class="item-details">
                        <div class="item-name">${item.name}</div>
                        <div class="item-calculation">
                            $${item.price.toFixed(2)} x ${item.quantity} 
                            <span class="item-total">$${totalPrice}</span>
                        </div>
                    </div>
                    <button class="remove-btn" data-index="${index}">
                        <svg width="14" height="16" xmlns="http://www.w3.org/2000/svg">
                            <path d="m12.728 0 2.122 2.122L2.122 14.85 0 12.728z" fill="currentColor" fill-rule="evenodd"/>
                            <path d="M0 2.122 2.122 0 14.85 12.728l-2.122 2.122z" fill="currentColor" fill-rule="evenodd"/>
                        </svg>
                    </button>
                </div>
            `;
        });
        
        cartHTML += '<button class="checkoutBtn">Checkout</button>';
        cartContent.innerHTML = cartHTML;
        
        // Add remove button listeners
        const removeBtns = cartContent.querySelectorAll(".remove-btn");
        removeBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                const index = parseInt(btn.dataset.index);
                removeFromCart(index);
            });
        });
    }
}

function createCartContent() {
    const cartContent = document.createElement('div');
    cartContent.className = 'cart-content';
    cartContainer.appendChild(cartContent);
    return cartContent;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    renderCart();
}

function updateCartCount() {
    cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    
    if (cartCount > 0) {
        cartBadge.classList.add('active');
        cartBadge.textContent = cartCount;
    } else {
        cartBadge.classList.remove('active');
    }
}

function showNotification(message) {
    const notification = document.querySelector(".notification");
    notification.querySelector('h3').textContent = message;
    notification.style.display = "block";
    notification.classList.add("show");
    
    setTimeout(() => {
        notification.classList.remove("show");
        setTimeout(() => {
            notification.style.display = "none";
        }, 300);
    }, 2000);
}

// Add to cart
addToCartBtn.addEventListener("click", () => {
    if (currentQuantity === 0) {
        showNotification("Please select a quantity before adding to cart");
        return;
    }
    
    const item = {
        id: "sneaker-1",
        name: "Fall Limited Edition Sneakers",
        price: 125.00,
        quantity: currentQuantity,
        img: "./images/image-product-1.jpg"
    };
    
    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(cartItem => cartItem.id === item.id);
    
    if (existingItemIndex !== -1) {
        // Update quantity if item exists
        cart[existingItemIndex].quantity += currentQuantity;
    } else {
        // Add new item if it doesn't exist
        cart.push(item);
    }
    
    // Reset quantity
    currentQuantity = 0;
    quantityCounter.textContent = currentQuantity;
    
    // Update cart display
    updateCartCount();
    renderCart();
    
    // Show success message
    showNotification("Item added to cart!");
});

// Cart dropdown toggle
cartIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    cartContainer.classList.toggle("active");
});

// Close cart when clicking outside
document.addEventListener("click", (e) => {
    if (!cartContainer.contains(e.target) && !cartIcon.contains(e.target)) {
        cartContainer.classList.remove("active");
    }
});

// Initialize cart
renderCart();

// Keyboard navigation for lightbox
document.addEventListener("keydown", (e) => {
    if (lightbox.style.display === "flex") {
        if (e.key === "Escape") {
            lightbox.style.display = "none";
        } else if (e.key === "ArrowLeft") {
            leftArrow.click();
        } else if (e.key === "ArrowRight") {
            rightArrow.click();
        }
    }
});

// Handle window resize for mobile/desktop functionality
window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        // Close mobile nav on resize to desktop
        navMenu.classList.remove("active");
        mobileOverlay.classList.remove("active");
    }
});
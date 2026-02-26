// ========================================
// MULTI-STEP CHECKOUT SYSTEM
// ========================================

// State Management
let checkoutState = {
    currentStep: 1,
    cart: {
        items: [
            {
                id: 1,
                name: 'Gaming Desk',
                price: 15000,
                quantity: 1,
                seller: 'TechStore',
                rating: 4.8,
                reviews: 1250,
                description: 'Premium gaming desk with cable management',
                image: 'Gaming_Desk.avif',
                specs: {
                    material: 'Steel + MDF',
                    color: 'Black',
                    dimensions: '120x60x75 cm',
                    weight: '25 kg'
                }
            }
        ],
        subtotal: 15000,
        tax: 1500,
        shipping: 0,
        discount: 0,
        total: 16500
    },
    shipping: {
        selectedAddress: null,
        savedAddresses: [],
        method: 'standard'
    },
    payment: {
        method: 'wallet',
        walletBalance: 0
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Checkout page loaded');
    initializeCheckout();
});

// Initialize checkout
function initializeCheckout() {
    const userEmail = sessionStorage.getItem('userEmail');
    
    if (!userEmail) {
        alert('Please login first');
        window.location.href = 'login/index.html';
        return;
    }
    
    // Load wallet balance
    loadWalletBalance(userEmail);
    
    // Load saved addresses
    loadSavedAddresses(userEmail);
    
    // Render initial step
    renderStep(1);
    
    // Calculate cart totals
    calculateTotals();
    
    // Update order summary
    updateOrderSummary();
}

// Load wallet balance
function loadWalletBalance(email) {
    const walletData = JSON.parse(localStorage.getItem('userWallet')) || {};
    const userWallet = walletData[email] || { balance: 0 };
    
    checkoutState.payment.walletBalance = userWallet.balance;
    
    // Update wallet display
    const balanceDisplay = document.querySelector('.balance-amount');
    if (balanceDisplay) {
        balanceDisplay.textContent = '₹' + userWallet.balance.toLocaleString('en-IN');
    }
    
    // Check if wallet has sufficient balance
    const walletCard = document.querySelector('.wallet-status-card');
    if (walletCard) {
        if (userWallet.balance < checkoutState.cart.total) {
            walletCard.style.backgroundColor = 'rgba(239, 68, 68, 0.05)';
            walletCard.style.borderColor = '#ef4444';
        }
    }
}

// Load saved addresses
function loadSavedAddresses(email) {
    const addressData = JSON.parse(localStorage.getItem('userAddresses')) || {};
    const userAddresses = addressData[email] || [];
    
    checkoutState.shipping.savedAddresses = userAddresses;
    
    // Render saved addresses
    const addressContainer = document.querySelector('.address-options');
    if (addressContainer && userAddresses.length > 0) {
        addressContainer.innerHTML = userAddresses.map((addr, idx) => `
            <label class="address-option">
                <input type="radio" name="savedAddress" value="${idx}" onchange="selectSavedAddress(${idx})">
                <div>
                    <strong>${addr.name}</strong><br>
                    ${addr.street}, ${addr.city} ${addr.zipcode}<br>
                    <small>Phone: ${addr.phone}</small>
                </div>
            </label>
        `).join('');
    }
}

// Calculate cart totals
function calculateTotals() {
    const subtotal = checkoutState.cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.10); // 10% tax
    const shipping = checkoutState.shipping.method === 'express' ? 500 : 0;
    const discount = checkoutState.cart.discount;
    
    checkoutState.cart.subtotal = subtotal;
    checkoutState.cart.tax = tax;
    checkoutState.cart.shipping = shipping;
    checkoutState.cart.total = subtotal + tax + shipping - discount;
}

// Update order summary sidebar
function updateOrderSummary() {
    const summaryContainer = document.querySelector('.order-summary');
    if (!summaryContainer) return;
    
    const { items, subtotal, tax, shipping, discount, total } = checkoutState.cart;
    
    let itemsHTML = items.map(item => `
        <div class="summary-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
        </div>
    `).join('');
    
    const discountHTML = discount > 0 ? `
        <div class="summary-item">
            <span>Discount</span>
            <span class="discount">-₹${discount.toLocaleString('en-IN')}</span>
        </div>
    ` : '';
    
    const paymentStatus = checkoutState.payment.walletBalance >= total ? 
        '<span class="payment-status-badge">✓ Ready to Checkout</span>' : 
        '<span class="payment-status-badge" style="background: rgba(239, 68, 68, 0.1); color: #ef4444;">⚠ Insufficient Balance</span>';
    
    summaryContainer.innerHTML = `
        <h3>Order Summary</h3>
        ${itemsHTML}
        <div class="summary-item">
            <span>Subtotal</span>
            <span>₹${subtotal.toLocaleString('en-IN')}</span>
        </div>
        <div class="summary-item">
            <span>Tax (10%)</span>
            <span>₹${tax.toLocaleString('en-IN')}</span>
        </div>
        <div class="summary-item">
            <span>Shipping</span>
            <span>₹${shipping.toLocaleString('en-IN')}</span>
        </div>
        ${discountHTML}
        <div class="summary-divider"></div>
        <div class="summary-total">
            <span>Total</span>
            <span>₹${total.toLocaleString('en-IN')}</span>
        </div>
        ${paymentStatus}
        <div class="security-badges">
            <div class="badge">🔒 Secure Checkout</div>
            <div class="badge">✓ 30-Day Return</div>
            <div class="badge">📞 24/7 Support</div>
        </div>
    `;
}

// Render checkout step
function renderStep(stepNum) {
    // Hide all steps
    document.querySelectorAll('.checkout-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show current step
    const currentStepElement = document.querySelector(`.checkout-step[data-step="${stepNum}"]`);
    if (currentStepElement) {
        currentStepElement.classList.add('active');
    }
    
    // Update progress indicators
    updateProgressIndicators(stepNum);
    
    checkoutState.currentStep = stepNum;
}

// Update progress indicators
function updateProgressIndicators(currentStep) {
    document.querySelectorAll('.progress-step').forEach((step, idx) => {
        const stepNum = idx + 1;
        step.classList.remove('active', 'completed');
        
        if (stepNum < currentStep) {
            step.classList.add('completed');
        } else if (stepNum === currentStep) {
            step.classList.add('active');
        }
    });
}

// Navigate between steps
function nextStep(stepNum) {
    // Validate current step before proceeding
    if (!validateStep(stepNum)) {
        return;
    }
    
    renderStep(stepNum + 1);
    updateOrderSummary();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function previousStep(stepNum) {
    if (stepNum > 1) {
        renderStep(stepNum - 1);
        updateOrderSummary();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Validate step before proceeding
function validateStep(stepNum) {
    switch(stepNum) {
        case 1: // Cart Review
            return true;
        
        case 2: // Shipping
            const address = validateShippingForm();
            if (!address) {
                showError('Please complete all shipping details');
                return false;
            }
            checkoutState.shipping.selectedAddress = address;
            return true;
        
        case 3: // Payment
            if (!validatePaymentMethod()) {
                showError('Please select a payment method');
                return false;
            }
            return true;
        
        default:
            return true;
    }
}

// Validate shipping form
function validateShippingForm() {
    // Check for saved address selection
    const savedAddressRadio = document.querySelector('input[name="savedAddress"]:checked');
    if (savedAddressRadio) {
        const idx = parseInt(savedAddressRadio.value);
        return checkoutState.shipping.savedAddresses[idx];
    }
    
    // Check for new address form
    const name = document.querySelector('input[name="fullName"]')?.value?.trim();
    const street = document.querySelector('input[name="street"]')?.value?.trim();
    const city = document.querySelector('input[name="city"]')?.value?.trim();
    const zipcode = document.querySelector('input[name="zipcode"]')?.value?.trim();
    const phone = document.querySelector('input[name="phone"]')?.value?.trim();
    
    if (name && street && city && zipcode && phone) {
        return { name, street, city, zipcode, phone };
    }
    
    return null;
}

// Validate payment method
function validatePaymentMethod() {
    const paymentRadio = document.querySelector('input[name="paymentMethod"]:checked');
    return paymentRadio !== null;
}

// Select saved address
function selectSavedAddress(idx) {
    checkoutState.shipping.selectedAddress = checkoutState.shipping.savedAddresses[idx];
}

// Update shipping method
function updateShippingMethod(method) {
    checkoutState.shipping.method = method;
    calculateTotals();
    updateOrderSummary();
}

// Update payment method
function updatePaymentMethod(method) {
    checkoutState.payment.method = method;
    
    // Show/hide relevant payment details
    if (method === 'wallet') {
        document.querySelector('[data-payment="wallet"]')?.style.display = 'block';
        document.querySelector('[data-payment="card"]')?.style.display = 'none';
        document.querySelector('[data-payment="crypto"]')?.style.display = 'none';
    }
}

// Apply promo code
function applyPromo() {
    const promoCode = document.querySelector('.promo-input')?.value?.trim().toUpperCase();
    
    if (!promoCode) {
        showError('Please enter a promo code');
        return;
    }
    
    // Mock promo codes
    const promoCodes = {
        'WELCOME10': 1500,
        'SUMMER20': 3000,
        'FLAT500': 500
    };
    
    if (promoCodes[promoCode]) {
        checkoutState.cart.discount = promoCodes[promoCode];
        showSuccess(`Promo code applied! Discount: ₹${promoCodes[promoCode]}`);
        calculateTotals();
        updateOrderSummary();
    } else {
        showError('Invalid promo code');
    }
}

// Place order
function placeOrder() {
    const userEmail = sessionStorage.getItem('userEmail');
    
    // Validate all required conditions
    if (checkoutState.payment.walletBalance < checkoutState.cart.total) {
        showError('Insufficient wallet balance. Please add funds.');
        return;
    }
    
    if (!document.querySelector('input[name="termsAccepted"]:checked')) {
        showError('Please accept terms and conditions');
        return;
    }
    
    // Process payment
    processPayment(userEmail);
}

// Process payment
function processPayment(email) {
    const walletData = JSON.parse(localStorage.getItem('userWallet')) || {};
    const userWallet = walletData[email] || { balance: 0, transactions: [] };
    
    // Deduct amount
    userWallet.balance -= checkoutState.cart.total;
    userWallet.transactions = userWallet.transactions || [];
    
    // Add transaction record
    userWallet.transactions.push({
        id: 'TXN' + Date.now(),
        type: 'purchase',
        amount: checkoutState.cart.total,
        items: checkoutState.cart.items,
        address: checkoutState.shipping.selectedAddress,
        date: new Date().toISOString(),
        status: 'completed'
    });
    
    walletData[email] = userWallet;
    localStorage.setItem('userWallet', JSON.stringify(walletData));
    
    // Show success
    showSuccess('Order placed successfully!');
    
    // Redirect after delay
    setTimeout(() => {
        window.location.href = 'buyhomepage.html';
    }, 2000);
}

// Utility functions
function showError(message) {
    alert('❌ ' + message); // Could be enhanced with better UI
}

function showSuccess(message) {
    alert('✓ ' + message); // Could be enhanced with better UI
}

function goToWallet() {
    window.location.href = 'add-funds.html';
}

function goBack() {
    window.history.back();
}

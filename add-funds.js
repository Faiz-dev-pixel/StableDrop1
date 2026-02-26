// ========================================
// ADD FUNDS PAGE FUNCTIONALITY
// ========================================

/**
 * Initialize the page on load
 */
document.addEventListener('DOMContentLoaded', function() {
    loadCurrentBalance();
    setupPaymentMethodListener();
    setupAmountListener();
    generateTransferReference();
});

/**
 * Load and display current balance
 */
function loadCurrentBalance() {
    try {
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
        const balance = userData.balance || 0;
        document.getElementById('currentBalance').textContent = '₹' + balance.toFixed(2);
    } catch (e) {
        document.getElementById('currentBalance').textContent = '₹0.00';
    }
}

/**
 * Generate unique transfer reference
 */
function generateTransferReference() {
    const randomNum = Math.floor(Math.random() * 100000);
    document.getElementById('transferRef').textContent = 'STABLE-USER-' + randomNum;
}

/**
 * Setup payment method selection listener
 */
function setupPaymentMethodListener() {
    const radioButtons = document.querySelectorAll('input[name="paymentMethod"]');
    
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            updatePaymentMethodFields(this.value);
        });
    });
    
    // Initialize with first method
    updatePaymentMethodFields('wallet');
}

/**
 * Update visible fields based on payment method
 */
function updatePaymentMethodFields(method) {
    document.getElementById('walletAddressGroup').style.display = method === 'wallet' ? 'block' : 'none';
    document.getElementById('bankDetailsGroup').style.display = method === 'bank' ? 'block' : 'none';
    document.getElementById('cardDetailsGroup').style.display = method === 'card' ? 'block' : 'none';

    // Clear card fields if not selected
    if (method !== 'card') {
        document.getElementById('cardNumber').value = '';
        document.getElementById('cardExpiry').value = '';
        document.getElementById('cardCVC').value = '';
    }
}

/**
 * Setup amount input listener for fee calculation
 */
function setupAmountListener() {
    const amountInput = document.getElementById('fundAmount');
    amountInput.addEventListener('input', calculateFees);
}

/**
 * Calculate and display fees based on amount
 */
function calculateFees() {
    const amount = parseFloat(document.getElementById('fundAmount').value) || 0;
    const networkFee = 25;
    const processingFeePercent = 0.02; // 2%
    const processingFee = amount * processingFeePercent;
    const total = amount + networkFee + processingFee;

    document.getElementById('feeAmount').textContent = '₹' + amount.toFixed(2);
    document.getElementById('networkFee').textContent = '₹' + networkFee.toFixed(2);
    document.getElementById('processingFee').textContent = '₹' + processingFee.toFixed(2);
    document.getElementById('totalFee').textContent = '₹' + total.toFixed(2);
}

/**
 * Copy wallet address to clipboard
 */
function copyToClipboard() {
    const walletInput = document.getElementById('walletAddress');
    walletInput.select();
    
    try {
        document.execCommand('copy');
        
        // Show feedback
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = 'Copied!';
        btn.style.backgroundColor = '#48bb78';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = '';
        }, 2000);
    } catch (err) {
        alert('Failed to copy address');
    }
}

/**
 * Handle form submission
 */
function handleSubmitFunds(event) {
    event.preventDefault();

    const fundAmount = parseFloat(document.getElementById('fundAmount').value);
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;

    // Validation
    if (!agreeTerms) {
        alert('Please agree to the terms and conditions');
        return;
    }

    if (fundAmount < 1) {
        alert('Minimum amount is ₹1');
        return;
    }

    if (fundAmount > 5000000) {
        alert('Maximum amount is ₹50,00,000');
        return;
    }

    // Validate payment method specific fields
    if (paymentMethod === 'card') {
        if (!validateCardDetails()) {
            return;
        }
    }

    // Process payment
    processPayment(fundAmount, paymentMethod);
}

/**
 * Validate card details
 */
function validateCardDetails() {
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    const expiry = document.getElementById('cardExpiry').value;
    const cvc = document.getElementById('cardCVC').value;

    if (cardNumber.length !== 16 || !/^\d+$/.test(cardNumber)) {
        alert('Please enter a valid 16-digit card number');
        return false;
    }

    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
        alert('Please enter expiry date in MM/YY format');
        return false;
    }

    if (cvc.length < 3 || cvc.length > 4 || !/^\d+$/.test(cvc)) {
        alert('Please enter a valid CVC');
        return false;
    }

    return true;
}

/**
 * Process the payment
 */
function processPayment(amount, method) {
    const submitBtn = document.querySelector('.btn-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';

    // Simulate payment processing
    setTimeout(() => {
        // Save the transaction
        const transaction = {
            id: 'TXN-' + Date.now(),
            amount: amount,
            method: method,
            date: new Date().toISOString(),
            status: 'completed'
        };

        // Update user data
        try {
            const userData = JSON.parse(localStorage.getItem('userData') || '{}');
            userData.balance = (userData.balance || 0) + amount;
            userData.lastTransaction = transaction;
            localStorage.setItem('userData', JSON.stringify(userData));

            // Store transaction
            const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
            transactions.push(transaction);
            localStorage.setItem('transactions', JSON.stringify(transactions));
        } catch (e) {
            console.log('Error saving transaction:', e);
        }

        // Show success message and redirect
        alert('✓ Funds added successfully! You will receive ₹' + amount.toFixed(2) + ' in your wallet.');
        window.location.href = 'profile.html';
    }, 2000);
}

/**
 * Format card input (add spaces)
 */
document.addEventListener('DOMContentLoaded', function() {
    const cardInput = document.getElementById('cardNumber');
    if (cardInput) {
        cardInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }

    const expiryInput = document.getElementById('cardExpiry');
    if (expiryInput) {
        expiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }
});

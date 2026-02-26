// Load profile image on page load
window.addEventListener('DOMContentLoaded', function() {
    loadProfileImage();
    loadProfileData();
    loadWalletData();
    checkSellerStatus();
    // Set email to readonly and auto-fill from session storage
    const userEmail = sessionStorage.getItem('userEmail');
    if (userEmail) {
        document.getElementById('email').value = userEmail;
    }
});

// Check if user has a store and show seller dashboard button
function checkSellerStatus() {
    const storeData = localStorage.getItem('storeData');
    const sellerTabBtn = document.getElementById('sellerTabBtn');
    
    if (storeData && sellerTabBtn) {
        sellerTabBtn.style.display = 'block';
    }
}

// Navigate to seller dashboard
function goToSellerDashboard() {
    window.location.href = 'seller-dashboard.html';
}

// Open file input when profile image is clicked
function openImageUpload() {
    document.getElementById('imageInput').click();
}

// Handle profile image change
function changeProfileImage(event) {
    const file = event.target.files[0];
    
    if (!file) return;
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
    }
    
    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
    }
    
    // Read file and convert to data URL
    const reader = new FileReader();
    reader.onload = function(e) {
        const dataUrl = e.target.result;
        
        // Save to localStorage
        const userEmail = sessionStorage.getItem('userEmail');
        if (userEmail) {
            let userProfiles = JSON.parse(localStorage.getItem('userProfiles') || '{}');
            if (!userProfiles[userEmail]) {
                userProfiles[userEmail] = {};
            }
            userProfiles[userEmail].profileImage = dataUrl;
            localStorage.setItem('userProfiles', JSON.stringify(userProfiles));
        }
        
        // Update the image display
        document.getElementById('profileImage').src = dataUrl;
        document.getElementById('profileImageMini').src = dataUrl;
    };
    reader.readAsDataURL(file);
}

// Load profile image from localStorage
function loadProfileImage() {
    const userEmail = sessionStorage.getItem('userEmail');
    if (userEmail) {
        const userProfiles = JSON.parse(localStorage.getItem('userProfiles') || '{}');
        if (userProfiles[userEmail] && userProfiles[userEmail].profileImage) {
            document.getElementById('profileImage').src = userProfiles[userEmail].profileImage;
            document.getElementById('profileImageMini').src = userProfiles[userEmail].profileImage;
        }
    }
}

// Save profile data
function saveProfile() {
    const userEmail = sessionStorage.getItem('userEmail');
    if (!userEmail) {
        alert('Please login first');
        return;
    }
    
    const fullName = document.getElementById('fullName').value;
    const phone = document.getElementById('phone').value;
    const bio = document.getElementById('bio').value;
    
    if (!fullName.trim()) {
        alert('Please enter your full name');
        return;
    }
    
    if (!phone.trim()) {
        alert('Please enter your phone number');
        return;
    }
    
    // Save to localStorage
    let userProfiles = JSON.parse(localStorage.getItem('userProfiles') || '{}');
    if (!userProfiles[userEmail]) {
        userProfiles[userEmail] = {};
    }
    
    userProfiles[userEmail].fullName = fullName;
    userProfiles[userEmail].phone = phone;
    userProfiles[userEmail].bio = bio;
    userProfiles[userEmail].savedDate = new Date().toLocaleString();
    
    localStorage.setItem('userProfiles', JSON.stringify(userProfiles));
    
    // Show success message
    showMessage('Profile saved successfully!', 'success');
    
    // Update minimized profile with new full name
    document.getElementById('miniFullName').textContent = fullName;
    
    // Minimize profile form and show options
    setTimeout(() => {
        minimizeProfileForm();
    }, 1000);
}

// Load profile data from localStorage
function loadProfileData() {
    const userEmail = sessionStorage.getItem('userEmail');
    if (userEmail) {
        const userProfiles = JSON.parse(localStorage.getItem('userProfiles') || '{}');
        if (userProfiles[userEmail]) {
            const profile = userProfiles[userEmail];
            if (profile.fullName) {
                document.getElementById('fullName').value = profile.fullName;
                document.getElementById('miniFullName').textContent = profile.fullName;
            }
            if (profile.phone) document.getElementById('phone').value = profile.phone;
            if (profile.bio) document.getElementById('bio').value = profile.bio;
        }
    }
}

// Load wallet data
function loadWalletData() {
    const userEmail = sessionStorage.getItem('userEmail');
    if (userEmail) {
        let userWallet = JSON.parse(localStorage.getItem('userWallet') || '{}');
        if (userWallet[userEmail]) {
            document.getElementById('walletBalance').textContent = userWallet[userEmail].balance || 0;
            loadTransactionHistory();
        } else {
            document.getElementById('walletBalance').textContent = '0';
        }
    }
}

// Load transaction history
function loadTransactionHistory() {
    const userEmail = sessionStorage.getItem('userEmail');
    const transactionsList = document.getElementById('transactionsList');
    
    if (!userEmail) return;
    
    let userWallet = JSON.parse(localStorage.getItem('userWallet') || '{}');
    const transactions = userWallet[userEmail]?.transactions || [];
    
    if (transactions.length === 0) {
        transactionsList.innerHTML = '<p class="no-transactions">No transactions yet</p>';
        return;
    }
    
    transactionsList.innerHTML = transactions.map(tx => `
        <div class="transaction-item">
            <div>
                <div class="transaction-type">${tx.type}</div>
                <div style="color: #999; font-size: 12px;">${tx.date}</div>
            </div>
            <div class="transaction-amount">${tx.type === 'Debit' ? '-' : '+'} ${tx.amount}</div>
        </div>
    `).join('');
}

// Minimize profile form
function minimizeProfileForm() {
    document.getElementById('profileCard').style.display = 'none';
    document.getElementById('profileMinimized').style.display = 'block';
    document.getElementById('optionsContainer').style.display = 'block';
    
    // Update email display
    const userEmail = sessionStorage.getItem('userEmail');
    document.getElementById('miniEmail').textContent = userEmail || 'user@email.com';
}

// Toggle profile form edit
function toggleProfileForm() {
    document.getElementById('profileCard').style.display = 'block';
    document.getElementById('profileMinimized').style.display = 'none';
    document.getElementById('optionsContainer').style.display = 'none';
}

// Show specific option
function showOption(optionName) {
    // Hide all content
    document.getElementById('walletOption').style.display = 'none';
    document.getElementById('transactionsOption').style.display = 'none';
    document.getElementById('settingsOption').style.display = 'none';
    
    // Remove active class from all tabs
    document.querySelectorAll('.option-tab').forEach(tab => tab.classList.remove('active'));
    
    // Show selected option and set active tab
    if (optionName === 'wallet') {
        document.getElementById('walletOption').style.display = 'block';
        document.querySelectorAll('.option-tab')[0].classList.add('active');
    } else if (optionName === 'transactions') {
        document.getElementById('transactionsOption').style.display = 'block';
        document.querySelectorAll('.option-tab')[1].classList.add('active');
        loadTransactionHistory();
    } else if (optionName === 'settings') {
        document.getElementById('settingsOption').style.display = 'block';
        document.querySelectorAll('.option-tab')[2].classList.add('active');
    }
}

// Add funds function - redirect to Add Funds page
function addFunds() {
    window.location.href = 'add-funds.html';
}

// Logout user
function logoutUser() {
    if (confirm('Are you sure you want to logout?')) {
        sessionStorage.clear();
        window.location.href = 'index.html';
    }
}

// Show success or error message
function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'success' ? 'success-message' : 'error-message';
    messageDiv.textContent = message;
    
    const profileCard = document.querySelector('.profile-card');
    profileCard.insertBefore(messageDiv, profileCard.firstChild);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

/* ========================================
   SELLER DASHBOARD LOGIC
   ======================================== */

// Subcategory options for each category
const categorySubcategories = {
    watches: ['Casual', 'Formal', 'Sports', 'Vintage'],
    shoes: ['Casual', 'Formal', 'Sports', 'Casual/Formal Hybrid'],
    clothes: ['Casual Wear', 'Formal Events', 'Sports/Gym', 'Party/Night Out'],
    books: ['Fiction', 'Non-Fiction', 'Educational', 'Comics'],
    electronics: ['Phones', 'Laptops', 'Accessories', 'Smart Devices'],
    home: ['Furniture', 'Decor', 'Kitchen', 'Bedding'],
    sports: ['Equipment', 'Apparel', 'Outdoor', 'Indoor'],
    beauty: ['Skincare', 'Makeup', 'Haircare', 'Fragrances'],
    toys: ['Action Figures', 'Building Sets', 'Games', 'Educational']
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    checkSellerStatus();
    loadStoreData();
    loadSellerProducts();
    updateProductStats();
    initializeEventListeners();
    loadStoreSettings();
});

// Initialize event listeners
function initializeEventListeners() {
    const descTextarea = document.getElementById('productDescription');
    if (descTextarea) {
        descTextarea.addEventListener('input', function() {
            document.getElementById('descCharCount').textContent = this.value.length;
        });
    }

    const bioTextarea = document.getElementById('settingsStoreBio');
    if (bioTextarea) {
        bioTextarea.addEventListener('input', function() {
            document.getElementById('bioCharCount').textContent = this.value.length;
        });
    }
}

// Check if user has created a store
function checkSellerStatus() {
    const userEmail = sessionStorage.getItem('userEmail');
    const storeData = localStorage.getItem('storeData');

    if (!userEmail) {
        alert('Please log in first');
        window.location.href = 'login/index.html';
        return;
    }

    if (!storeData) {
        alert('You need to create a store first. Redirecting to store setup...');
        window.location.href = 'store.html';
        return;
    }
}

// Load store data
function loadStoreData() {
    const storeData = JSON.parse(localStorage.getItem('storeData') || '{}');
    
    // Populate store info card
    const storeInfoContent = document.getElementById('storeInfoContent');
    storeInfoContent.innerHTML = `
        <div class="info-item">
            <div class="info-label">Store Name</div>
            <div class="info-value">${storeData.storeName || 'N/A'}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Store Category</div>
            <div class="info-value">${storeData.storeCategory || 'N/A'}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Owner</div>
            <div class="info-value">${storeData.ownerName || 'N/A'}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Email</div>
            <div class="info-value">${storeData.ownerEmail || 'N/A'}</div>
        </div>
    `;
}

// Load store settings
function loadStoreSettings() {
    const storeData = JSON.parse(localStorage.getItem('storeData') || '{}');
    
    document.getElementById('settingsStoreName').value = storeData.storeName || '';
    document.getElementById('settingsStoreUrl').value = `stabledrop.com/stores/${storeData.storeUrl}` || '';
    document.getElementById('settingsStoreCategory').value = storeData.storeCategory || '';
    document.getElementById('settingsStoreBio').value = storeData.storeBio || '';
    
    const bioCharCount = storeData.storeBio ? storeData.storeBio.length : 0;
    document.getElementById('bioCharCount').textContent = bioCharCount;
}

// Update subcategory options based on selected category
function updateSubcategoryOptions() {
    const category = document.getElementById('productCategory').value;
    const subcategorySelect = document.getElementById('productSubcategory');
    
    subcategorySelect.innerHTML = '<option value="">Select subcategory</option>';
    
    if (category && categorySubcategories[category]) {
        categorySubcategories[category].forEach(subcategory => {
            const option = document.createElement('option');
            option.value = subcategory;
            option.textContent = subcategory;
            subcategorySelect.appendChild(option);
        });
    }
}

// Load seller products
function loadSellerProducts() {
    const userEmail = sessionStorage.getItem('userEmail');
    const allProducts = JSON.parse(localStorage.getItem('sellerProducts') || '{}');
    const userProducts = allProducts[userEmail] || [];
    
    const productsContainer = document.getElementById('productsListContainer');
    
    if (userProducts.length === 0) {
        productsContainer.innerHTML = '<div class="empty-state">No products yet. <a href="#" onclick="switchTab(\'addProduct\')">Add your first product!</a></div>';
        return;
    }

    productsContainer.innerHTML = userProducts.map(product => `
        <div class="product-item">
            <div class="product-image">
                ${product.image.includes('.') && (product.image.includes('.jpg') || product.image.includes('.png') || product.image.includes('.webp')) ? 
                    `<img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">` :
                    `📦`
                }
            </div>
            <div class="product-content">
                <p class="product-name">${product.name}</p>
                <p class="product-price">💰 ${product.price} coins</p>
                <p class="product-stock">Stock: ${product.stock} units</p>
                <p style="font-size: 12px; color: #667eea;">${product.category} - ${product.subcategory}</p>
                <div class="product-actions">
                    <button class="btn-edit" onclick="editProduct(${product.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteProduct(${product.id})">Delete</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Handle add product form submission
function handleAddProduct(event) {
    event.preventDefault();
    
    const userEmail = sessionStorage.getItem('userEmail');
    const storeData = JSON.parse(localStorage.getItem('storeData') || '{}');
    
    const product = {
        id: Date.now(),
        name: document.getElementById('productName').value,
        description: document.getElementById('productDescription').value,
        category: document.getElementById('productCategory').value,
        subcategory: document.getElementById('productSubcategory').value,
        price: parseInt(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value),
        image: document.getElementById('productImage').value,
        storeName: storeData.storeName,
        storeUrl: storeData.storeUrl,
        ownerEmail: userEmail,
        createdAt: new Date().toISOString(),
        sold: 0
    };

    // Validate store category matches
    if (storeData.storeCategory !== product.category) {
        alert(`Your store is set up for "${storeData.storeCategory}" category. You can only add products from this category.`);
        return;
    }

    // Save product to seller products storage
    let allProducts = JSON.parse(localStorage.getItem('sellerProducts') || '{}');
    if (!allProducts[userEmail]) {
        allProducts[userEmail] = [];
    }
    allProducts[userEmail].push(product);
    localStorage.setItem('sellerProducts', JSON.stringify(allProducts));

    // Also add to category products for display in marketplace
    addProductToCategory(product);

    showMessage('Product added successfully!', 'success');
    
    // Reset form and reload
    document.getElementById('addProductForm').reset();
    loadSellerProducts();
    updateProductStats();
    
    // Switch back to products tab
    setTimeout(() => switchTab('products'), 1500);
}

// Add product to category products (for marketplace display)
function addProductToCategory(product) {
    const categoryKey = `categoryProducts_${product.category}`;
    let categoryData = JSON.parse(localStorage.getItem(categoryKey) || '[]');
    
    // Map the product to the category filter structure
    const categoryProduct = {
        id: product.id,
        title: product.name,
        price: product.price,
        description: product.description,
        image: product.image,
        storeName: product.storeName,
        storeUrl: product.storeUrl,
        ownerEmail: product.ownerEmail,
        isSellerProduct: true,
        ...getCategorySpecificFields(product.category, product.subcategory)
    };
    
    categoryData.push(categoryProduct);
    localStorage.setItem(categoryKey, JSON.stringify(categoryData));
}

// Get category-specific fields for filtering
function getCategorySpecificFields(category, subcategory) {
    const fields = {};
    
    switch(category) {
        case 'watches':
            fields.style = subcategory;
            fields.budget = 'Mid-range (₹5,000-₹15,000)';
            fields.type = 'Digital';
            break;
        case 'shoes':
            fields.type = subcategory;
            fields.budget = 'Standard (₹2,000-₹5,000)';
            fields.material = 'Synthetic';
            break;
        case 'clothes':
            fields.occasion = subcategory;
            fields.budget = 'Affordable (₹1,000-₹3,000)';
            fields.fit = 'Regular Fit';
            break;
        default:
            fields[subcategory.toLowerCase()] = subcategory;
    }
    
    return fields;
}

// Delete product
function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    const userEmail = sessionStorage.getItem('userEmail');
    let allProducts = JSON.parse(localStorage.getItem('sellerProducts') || '{}');
    
    if (allProducts[userEmail]) {
        const productIndex = allProducts[userEmail].findIndex(p => p.id === productId);
        if (productIndex > -1) {
            const deletedProduct = allProducts[userEmail][productIndex];
            allProducts[userEmail].splice(productIndex, 1);
            localStorage.setItem('sellerProducts', JSON.stringify(allProducts));
            
            // Remove from category products too
            removeProductFromCategory(productId, deletedProduct.category);
            
            loadSellerProducts();
            updateProductStats();
            showMessage('Product deleted successfully!', 'success');
        }
    }
}

// Remove product from category
function removeProductFromCategory(productId, category) {
    const categoryKey = `categoryProducts_${category}`;
    let categoryData = JSON.parse(localStorage.getItem(categoryKey) || '[]');
    categoryData = categoryData.filter(p => p.id !== productId);
    localStorage.setItem(categoryKey, JSON.stringify(categoryData));
}

// Update product stats
function updateProductStats() {
    const userEmail = sessionStorage.getItem('userEmail');
    const allProducts = JSON.parse(localStorage.getItem('sellerProducts') || '{}');
    const userProducts = allProducts[userEmail] || [];
    
    const totalProducts = userProducts.length;
    const totalSales = userProducts.reduce((sum, p) => sum + (p.sold || 0) * p.price, 0);
    const totalOrders = userProducts.reduce((sum, p) => sum + (p.sold || 0), 0);
    
    document.getElementById('totalProducts').textContent = totalProducts;
    document.getElementById('totalSales').textContent = totalSales;
    document.getElementById('totalOrders').textContent = totalOrders;
}

// Handle store settings update
function handleStoreSettingsUpdate(event) {
    event.preventDefault();
    
    const storeData = JSON.parse(localStorage.getItem('storeData') || '{}');
    storeData.storeBio = document.getElementById('settingsStoreBio').value;
    
    localStorage.setItem('storeData', JSON.stringify(storeData));
    showMessage('Store settings updated successfully!', 'success');
}

// Switch between tabs
function switchTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.dashboard-tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Hide all sidebar buttons
    const buttons = document.querySelectorAll('.sidebar-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Show selected tab
    const tabElement = document.getElementById(tabName + 'Tab');
    if (tabElement) {
        tabElement.classList.add('active');
    } else if (tabName === 'addProduct') {
        document.getElementById('addProductTab').classList.add('active');
    }
    
    // Activate corresponding sidebar button
    const tabMapping = {
        'overview': 'overview',
        'products': 'products',
        'store': 'store',
        'orders': 'orders',
        'addProduct': 'products'
    };
    
    const buttonName = tabMapping[tabName] || tabName;
    document.querySelectorAll('.sidebar-btn').forEach(btn => {
        if (btn.textContent.toLowerCase().includes(buttonName)) {
            btn.classList.add('active');
        }
    });
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Preview store
function previewStore() {
    const storeData = JSON.parse(localStorage.getItem('storeData') || '{}');
    window.location.href = `store-designer.html?storeId=${storeData.storeUrl}&preview=true`;
}

// Edit store design
function editStore() {
    const storeData = JSON.parse(localStorage.getItem('storeData') || '{}');
    window.location.href = `store-designer.html?storeId=${storeData.storeUrl}`;
}

// Delete store
function deleteStore() {
    if (!confirm('Are you sure you want to delete your entire store? This action cannot be undone.')) return;
    
    const userEmail = sessionStorage.getItem('userEmail');
    
    // Remove all store-related data
    localStorage.removeItem('storeData');
    
    // Remove seller products
    let allProducts = JSON.parse(localStorage.getItem('sellerProducts') || '{}');
    delete allProducts[userEmail];
    localStorage.setItem('sellerProducts', JSON.stringify(allProducts));
    
    showMessage('Store deleted successfully!', 'success');
    
    setTimeout(() => {
        window.location.href = 'homepage.html';
    }, 1500);
}

// Show message
function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#dcfce7' : '#fee2e2'};
        color: ${type === 'success' ? '#166534' : '#991b1b'};
        border-radius: 8px;
        border: 2px solid ${type === 'success' ? '#86efac' : '#fca5a5'};
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 3000);
}

// Handle logout
function handleLogout() {
    if (confirm('Are you sure you want to log out?')) {
        sessionStorage.removeItem('userLoggedIn');
        sessionStorage.removeItem('userEmail');
        window.location.href = 'homepage.html';
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// EXAMPLE MODIFICATIONS FOR CATEGORY FILTERS
// Add this file as reference for customizing your filter system

// ============================================
// EXAMPLE 1: Adding More Products to a Category
// ============================================

// Original: 8 products in watches category
// To add more, edit js/categoryFilters.js in the watches section:

const newProductsForWatches = [
    {
        id: 9,
        title: 'Hybrid Smartwatch',
        price: 11999,
        style: 'Sports',
        budget: 'Mid-range',
        type: 'Hybrid',
        image: 'smartwatch.avif',
        description: 'Analog display with smart features'
    },
    {
        id: 10,
        title: 'Budget Digital Watch',
        price: 1299,
        style: 'Casual',
        budget: 'Budget',
        type: 'Digital',
        image: 'digital-watch.avif',
        description: 'Simple, reliable, affordable'
    },
    {
        id: 11,
        title: 'Luxury Mechanical Watch',
        price: 89999,
        style: 'Formal',
        budget: 'Luxury',
        type: 'Analog',
        image: 'mechanical-watch.avif',
        description: 'Swiss-made automatic movement'
    },
    {
        id: 12,
        title: 'Vintage Military Watch',
        price: 7999,
        style: 'Vintage',
        budget: 'Mid-range',
        type: 'Analog',
        image: 'military-watch.avif',
        description: 'Classic military timepiece design'
    }
];

// ============================================
// EXAMPLE 2: Modifying Questions for a Category
// ============================================

// Original questions for shoes:
const originalShoeQuestions = [
    {
        id: 'type',
        question: 'What type of shoes do you need?',
        options: ['Casual', 'Formal', 'Sports', 'Casual/Formal Hybrid']
    }
];

// Modified to add more options:
const updatedShoeQuestions = [
    {
        id: 'type',
        question: 'What type of shoes do you need?',
        options: [
            'Casual',
            'Formal',
            'Sports',
            'Casual/Formal Hybrid',
            'Flip Flops',         // NEW
            'Boots',              // NEW
            'Sandals'             // NEW
        ]
    },
    {
        id: 'budget',
        question: 'What is your budget?',
        options: [
            'Budget (Under ₹2,000)',
            'Standard (₹2,000-₹5,000)',
            'Premium (₹5,000-₹10,000)',
            'Luxury (Above ₹10,000)',
            'Ultra Luxury (Above ₹20,000)' // NEW OPTION
        ]
    },
    {
        id: 'material',
        question: 'Preferred material?',
        options: ['Leather', 'Canvas', 'Synthetic', 'Mixed']
    },
    {
        id: 'season',  // NEW QUESTION
        question: 'Which season?',
        options: ['Summer', 'Winter', 'All-Season']
    }
];

// Then add 'season' attribute to each product:
// { ..., season: 'Summer', ... }

// ============================================
// EXAMPLE 3: Adding a Completely New Category
// ============================================

// To add "Furniture" category (if not already in buy homepage):
const furnitureCategory = {
    questions: [
        {
            id: 'type',
            question: 'What type of furniture do you need?',
            options: ['Seating', 'Tables', 'Storage', 'Bedroom']
        },
        {
            id: 'budget',
            question: 'What is your budget?',
            options: ['Budget', 'Affordable', 'Mid-range', 'Premium', 'Luxury']
        },
        {
            id: 'style',
            question: 'Preferred style?',
            options: ['Modern', 'Traditional', 'Industrial', 'Minimalist', 'Bohemian']
        }
    ],
    products: [
        {
            id: 1,
            title: 'Budget Wooden Chair',
            price: 3999,
            type: 'Seating',
            budget: 'Budget',
            style: 'Modern',
            image: 'chair.avif',
            description: 'Simple wooden dining chair'
        },
        {
            id: 2,
            title: 'Modern Sofa',
            price: 34999,
            type: 'Seating',
            budget: 'Premium',
            style: 'Modern',
            image: 'sofa.avif',
            description: 'Contemporary L-shaped sofa'
        },
        // Add 6 more products...
    ]
};

// ============================================
// EXAMPLE 4: Modifying Filter Logic
// ============================================

// Original filtering (in categoryFilters.js):
function filterProducts(categoryName, userAnswers) {
    const products = getCategoryProducts(categoryName);
    
    return products.filter(product => {
        for (let key in userAnswers) {
            if (product[key] && product[key] !== userAnswers[key]) {
                return false;
            }
        }
        return true;
    });
}

// Enhanced filtering with partial matching:
function filterProductsWithRanges(categoryName, userAnswers) {
    const products = getCategoryProducts(categoryName);
    
    return products.filter(product => {
        // Check exact matches
        for (let key in userAnswers) {
            if (product[key] && product[key] !== userAnswers[key]) {
                // Allow similar items if no exact match
                if (key === 'budget') {
                    // Show similar budget items
                    continue;
                }
                return false;
            }
        }
        return true;
    });
}

// ============================================
// EXAMPLE 5: Adding Sort Options
// ============================================

// Add after filtering to sort results:
function sortProducts(products, sortBy = 'relevant') {
    const sorted = [...products];
    
    switch(sortBy) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            sorted.sort((a, b) => a.title.localeCompare(b.title));
            break;
        default:
            // Keep original order (most relevant)
            break;
    }
    
    return sorted;
}

// Usage in displayFilteredProducts():
// const products = filterProducts(categoryName, filters);
// const sorted = sortProducts(products, 'price-low');

// ============================================
// EXAMPLE 6: Adding Price Range Filter
// ============================================

// Update question to include price range:
function addPriceRangeQuestion() {
    // Instead of budget categories, use actual range:
    const priceQuestion = {
        id: 'priceRange',
        question: 'Max price you want to pay?',
        options: [
            'Up to ₹1,000',
            '₹1,000 - ₹5,000',
            '₹5,000 - ₹10,000',
            'Above ₹10,000'
        ]
    };
    
    // Enhanced filtering for price:
    function filterByPrice(products, priceRange) {
        const rangeMap = {
            'Up to ₹1,000': [0, 1000],
            '₹1,000 - ₹5,000': [1000, 5000],
            '₹5,000 - ₹10,000': [5000, 10000],
            'Above ₹10,000': [10000, Infinity]
        };
        
        const [min, max] = rangeMap[priceRange];
        return products.filter(p => p.price >= min && p.price <= max);
    }
}

// ============================================
// EXAMPLE 7: Saving User Preferences
// ============================================

function saveUserPreferences(categoryName, userAnswers) {
    const prefs = JSON.parse(localStorage.getItem('userPreferences') || '{}');
    prefs[categoryName] = {
        answers: userAnswers,
        timestamp: new Date().toISOString()
    };
    localStorage.setItem('userPreferences', JSON.stringify(prefs));
}

function getUserPreferences(categoryName) {
    const prefs = JSON.parse(localStorage.getItem('userPreferences') || '{}');
    return prefs[categoryName];
}

// Pre-fill form with saved preferences:
function loadSavedPreferences(categoryName) {
    const saved = getUserPreferences(categoryName);
    if (!saved) return;
    
    // Pre-select buttons based on saved answers
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach(btn => {
        const value = btn.getAttribute('data-value');
        const question = btn.getAttribute('data-question');
        
        if (saved.answers[question] === value) {
            btn.classList.add('selected');
            window.filterAnswers = window.filterAnswers || {};
            window.filterAnswers[question] = value;
        }
    });
}

// ============================================
// EXAMPLE 8: Adding Product Reviews/Ratings
// ============================================

// Extend product structure:
const enhancedProduct = {
    id: 1,
    title: 'Wireless Headphones',
    price: 8999,
    style: 'Audio Devices',
    budget: 'Mid-range',
    brand: 'Samsung/Trusted',
    image: 'headphones.avif',
    description: 'Noise cancellation with 40-hour battery',
    
    // NEW FIELDS:
    rating: 4.5,           // Out of 5
    reviews: 234,          // Number of reviews
    inStock: true,
    discount: 10,          // Percentage
    originalPrice: 9999
};

// Display rating in product card:
function getProductHTML(product) {
    const discountedPrice = product.originalPrice ? 
        (product.originalPrice * (1 - product.discount / 100)).toFixed(0) : 
        product.price;
    
    const ratingHTML = product.rating ? 
        `<div class="product-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>` : 
        '';
    
    const discountHTML = product.discount ? 
        `<div class="product-discount">-${product.discount}%</div>` : 
        '';
    
    return `
        <div class="product-card">
            ${discountHTML}
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <h2>${product.title}</h2>
            ${ratingHTML}
            <p class="product-description">${product.description}</p>
            <p class="product-cost">₹${discountedPrice}</p>
            <button class="buy-now-btn">Buy Now</button>
        </div>
    `;
}

// ============================================
// EXAMPLE 9: Category-Specific Styling
// ============================================

// Add this to filter-modal.css for custom styling per category:
.filter-modal-watches {
    border-top: 4px solid #FFB81C;  /* Gold for watches */
}

.filter-modal-shoes {
    border-top: 4px solid #FF6B6B;  /* Red for shoes */
}

.filter-modal-books {
    border-top: 4px solid #4ECDC4;  /* Teal for books */
}

.filter-modal-electronics {
    border-top: 4px solid #9B59B6;  /* Purple for electronics */
}

// Apply in JavaScript:
// modalElement.classList.add(`filter-modal-${categoryName}`);

// ============================================
// EXAMPLE 10: Analytics Tracking
// ============================================

function trackFilterUsage(categoryName, userAnswers) {
    const event = {
        timestamp: new Date().toISOString(),
        category: categoryName,
        filters: userAnswers,
        userAgent: navigator.userAgent
    };
    
    // Send to analytics server (optional):
    // fetch('/api/analytics', {
    //     method: 'POST',
    //     body: JSON.stringify(event)
    // });
    
    // Or store locally for later analysis:
    const analytics = JSON.parse(localStorage.getItem('filterAnalytics') || '[]');
    analytics.push(event);
    localStorage.setItem('filterAnalytics', JSON.stringify(analytics));
}

// Call this when user applies filters:
// trackFilterUsage(categoryName, userAnswers);

// ============================================
// USAGE NOTES
// ============================================
/*
1. All examples above are optional enhancements
2. The base system works perfectly as-is
3. Modify js/categoryFilters.js to implement changes
4. Always test after modifications
5. Backup original before making changes
6. Consider user experience when adding features
7. Keep filters simple and intuitive
8. Monitor performance with large product lists

*/

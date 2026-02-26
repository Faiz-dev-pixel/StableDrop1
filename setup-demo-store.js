/* ========================================
   DEMO STORE SETUP SCRIPT
   This script creates a demo store with products from all categories
   ======================================== */

// Run this in the browser console on any page
function setupDemoStore() {
    console.log('Setting up demo store...');
    
    // Step 1: Set up user session
    sessionStorage.setItem('userEmail', 'demo@stabledrop.com');
    
    // Step 2: Create store data
    const storeData = {
        storeName: 'Premium Demo Store',
        storeUrl: 'premium-demo-store',
        storeDescription: 'A comprehensive demo store showcasing all product categories with watches, shoes, clothes, books, electronics, home & garden, sports, beauty, and toys & games.',
        storeCategory: 'Multi-Category',
        ownerName: 'Demo Owner',
        businessType: 'Multi-Category Retailer',
        taxId: 'TAX123456789',
        ownerEmail: 'demo@stabledrop.com',
        ownerPhone: '+91 9999999999',
        country: 'India',
        state: 'Maharashtra',
        city: 'Mumbai',
        address: '123 Demo Street, Business District',
        zipcode: '400001',
        primaryColor: '#FFB81C',
        secondaryColor: '#1a1a1a',
        storeBio: 'Welcome to our Premium Demo Store! We offer a wide selection of high-quality products across all categories including watches, shoes, clothing, books, electronics, home & garden items, sports equipment, beauty products, and toys & games.',
        shippingPolicy: 'Free shipping on orders above ₹500. Standard delivery within 3-5 business days. Express delivery available.',
        returnsPolicy: '30-day money-back guarantee on all products. Free returns on defective items.',
        paymentMethods: ['Credit Card', 'Debit Card', 'UPI', 'Net Banking'],
        createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('storeData', JSON.stringify(storeData));
    console.log('✓ Store created:', storeData.storeName);
    
    // Step 3: Add products from all categories
    const allProducts = {};
    const userEmail = 'demo@stabledrop.com';
    const products = [];
    
    // Category data with products
    const categories = {
        watches: [
            { id: 101, title: 'Classic Analog Watch', price: 2499, style: 'Casual', budget: 'Budget (Under ₹5,000)', type: 'Analog', image: 'watch-analog-casual.jpg', description: 'Elegant stainless steel watch with date display', subcategory: 'Casual' },
            { id: 102, title: 'Sports Digital Watch', price: 3999, style: 'Sports', budget: 'Budget (Under ₹5,000)', type: 'Digital', image: 'watch-sport-budget.jpg', description: 'Water-resistant with sport modes', subcategory: 'Sports' },
            { id: 103, title: 'Formal Business Watch', price: 12999, style: 'Formal', budget: 'Mid-range (₹5,000-₹15,000)', type: 'Analog', image: 'watch-business-formal.jpg', description: 'Premium leather strap automatic movement', subcategory: 'Formal' },
            { id: 104, title: 'Smart Fitness Watch', price: 8999, style: 'Sports', budget: 'Mid-range (₹5,000-₹15,000)', type: 'Smartwatch', image: 'watch-fitness-tracker.jpg', description: 'Track fitness with heart rate monitor', subcategory: 'Sports' }
        ],
        shoes: [
            { id: 201, title: 'Classic Canvas Sneakers', price: 1999, type: 'Casual', budget: 'Budget (Under ₹2,000)', material: 'Canvas', image: 'shoes-canvas-casual.jpg', description: 'Comfortable everyday casual shoes', subcategory: 'Casual' },
            { id: 202, title: 'Chelsea Boots', price: 5999, type: 'Formal', budget: 'Standard (₹2,000-₹5,000)', material: 'Leather', image: 'boots-chelsea.jpg', description: 'Timeless formal ankle boots', subcategory: 'Formal' },
            { id: 203, title: 'Running Sports Shoes', price: 1999, type: 'Sports', budget: 'Budget (Under ₹2,000)', material: 'Synthetic', image: 'shoes-running-budget.jpg', description: 'Affordable sports shoes', subcategory: 'Sports' },
            { id: 204, title: 'Casual Loafers', price: 3499, type: 'Casual/Formal Hybrid', budget: 'Standard (₹2,000-₹5,000)', material: 'Leather', image: 'product-item.jpg', description: 'Versatile slip-on style', subcategory: 'Hybrid' }
        ],
        clothes: [
            { id: 301, title: 'Basic Cotton T-Shirt', price: 599, occasion: 'Casual Wear', budget: 'Budget (Under ₹1,000)', fit: 'Regular Fit', image: 'tshirt-basic.jpg', description: 'Comfortable everyday classic', subcategory: 'Casual' },
            { id: 302, title: 'Formal Office Shirt', price: 1999, occasion: 'Formal Events', budget: 'Affordable (₹1,000-₹3,000)', fit: 'Slim Fit', image: 'shirt-formal.jpg', description: 'Professional office wear', subcategory: 'Formal' },
            { id: 303, title: 'Gym Performance T-Shirt', price: 1299, occasion: 'Sports/Gym', budget: 'Budget (Under ₹1,000)', fit: 'Slim Fit', image: 'gym-equipment.jpg', description: 'Moisture-wicking athletic wear', subcategory: 'Sports' },
            { id: 304, title: 'Party Dress', price: 2499, occasion: 'Party/Night Out', budget: 'Affordable (₹1,000-₹3,000)', fit: 'Regular Fit', image: 'dress-party.jpg', description: 'Casual party dress', subcategory: 'Party' }
        ],
        books: [
            { id: 401, title: 'The Great Adventure Novel', price: 299, genre: 'Fiction', level: 'Beginner', format: 'Paperback', image: 'product-item.jpg', description: 'Engaging page-turner story', subcategory: 'Fiction' },
            { id: 402, title: 'Business Strategy Guide', price: 599, genre: 'Non-Fiction', level: 'Intermediate', format: 'Hardcover', image: 'product-item.jpg', description: 'Practical business insights', subcategory: 'NonFiction' },
            { id: 403, title: 'Personal Development Masterclass', price: 449, genre: 'Self-Help', level: 'Beginner', format: 'Paperback', image: 'product-item.jpg', description: 'Transform your life', subcategory: 'SelfHelp' },
            { id: 404, title: 'Educational Beginner', price: 399, genre: 'Educational', level: 'Beginner', format: 'Paperback', image: 'book-educational.jpg', description: 'Educational beginner', subcategory: 'Educational' }
        ],
        electronics: [
            { id: 501, title: 'Basic Wired Headphones', price: 599, type: 'Audio Devices', budget: 'Budget (Under ₹2,000)', brand: 'Generic/Budget-friendly', image: 'product-item.jpg', description: 'Budget audio', subcategory: 'Audio' },
            { id: 502, title: 'Samsung Fast Charger', price: 3999, type: 'Charging Accessories', budget: 'Mid-range (₹2,000-₹10,000)', brand: 'Samsung/Trusted', image: 'product-item.jpg', description: 'Quality charger', subcategory: 'Charging' },
            { id: 503, title: 'Wireless Keyboard', price: 5999, type: 'Computing', budget: 'Mid-range (₹2,000-₹10,000)', brand: 'Samsung/Trusted', image: 'product-item.jpg', description: 'Quality keyboard', subcategory: 'Computing' },
            { id: 504, title: 'Samsung Smart Speaker', price: 7999, type: 'Smart Home', budget: 'Mid-range (₹2,000-₹10,000)', brand: 'Samsung/Trusted', image: 'product-item.jpg', description: 'Smart speaker', subcategory: 'SmartHome' }
        ],
        'home-garden': [
            { id: 601, title: 'Basic Plastic Chair Budget', price: 1299, category: 'Furniture', budget: 'Budget (Under ₹3,000)', style: 'Modern', image: 'product-item.jpg', description: 'Simple seating', subcategory: 'Furniture' },
            { id: 602, title: 'Modern Wall Art', price: 799, category: 'Decor', budget: 'Budget (Under ₹3,000)', style: 'Modern', image: 'product-item.jpg', description: 'Wall decoration', subcategory: 'Decor' },
            { id: 603, title: 'Basic Garden Shovel', price: 499, category: 'Garden Tools', budget: 'Budget (Under ₹3,000)', style: 'Modern', image: 'product-item.jpg', description: 'Basic tool', subcategory: 'GardenTools' },
            { id: 604, title: 'Modern Kitchen Utensils', price: 799, category: 'Kitchen Appliances', budget: 'Budget (Under ₹3,000)', style: 'Modern', image: 'product-item.jpg', description: 'Kitchen tools', subcategory: 'Kitchen' }
        ],
        'sports-outdoors': [
            { id: 701, title: 'Basic Yoga Mat', price: 499, activity: 'Fitness', budget: 'Budget (Under ₹2,000)', level: 'Beginner', image: 'product-item.jpg', description: 'Basic yoga mat', subcategory: 'Fitness' },
            { id: 702, title: 'Basic Helmet', price: 799, activity: 'Cycling', budget: 'Budget (Under ₹2,000)', level: 'Beginner', image: 'product-item.jpg', description: 'Safety helmet', subcategory: 'Cycling' },
            { id: 703, title: 'Basic Backpack', price: 999, activity: 'Hiking', budget: 'Budget (Under ₹2,000)', level: 'Beginner', image: 'product-item.jpg', description: 'Day pack', subcategory: 'Hiking' },
            { id: 704, title: 'Swimming Goggles', price: 399, activity: 'Water Sports', budget: 'Budget (Under ₹2,000)', level: 'Beginner', image: 'swimming-gear.jpg', description: 'Swimming basics', subcategory: 'WaterSports' }
        ],
        'beauty-care': [
            { id: 801, title: 'Budget Face Wash', price: 299, type: 'Skincare', budget: 'Budget (Under ₹500)', skin: 'Dry', image: 'product-item.jpg', description: 'Basic cleanser', subcategory: 'Skincare' },
            { id: 802, title: 'Budget Shampoo', price: 199, type: 'Haircare', budget: 'Budget (Under ₹500)', skin: 'Combination', image: 'product-item.jpg', description: 'Basic shampoo', subcategory: 'Haircare' },
            { id: 803, title: 'Basic Lipstick', price: 299, type: 'Makeup', budget: 'Budget (Under ₹500)', skin: 'Combination', image: 'product-item.jpg', description: 'Simple lipstick', subcategory: 'Makeup' },
            { id: 804, title: 'Basic Razor Kit', price: 299, type: 'Grooming', budget: 'Budget (Under ₹500)', skin: 'Combination', image: 'product-item.jpg', description: 'Basic grooming', subcategory: 'Grooming' }
        ],
        'toys-games': [
            { id: 901, title: 'Basic Puzzle', price: 299, ageGroup: 'Kids (3-8)', type: 'Educational', budget: 'Budget (Under ₹500)', image: 'product-item.jpg', description: 'Simple puzzle', subcategory: 'Educational' },
            { id: 902, title: 'Cartoon Figure Set', price: 399, ageGroup: 'Kids (3-8)', type: 'Action Figures', budget: 'Budget (Under ₹500)', image: 'product-item.jpg', description: 'Character figures', subcategory: 'ActionFigures' },
            { id: 903, title: 'Simple Board Game', price: 399, ageGroup: 'Kids (3-8)', type: 'Board Games', budget: 'Budget (Under ₹500)', image: 'product-item.jpg', description: 'Basic game', subcategory: 'BoardGames' },
            { id: 904, title: 'Basic Building Blocks', price: 399, ageGroup: 'Kids (3-8)', type: 'Building Sets', budget: 'Budget (Under ₹500)', image: 'product-item.jpg', description: 'Building blocks', subcategory: 'Building' }
        ]
    };
    
    // Flatten all products and add category info
    for (let categoryName in categories) {
        categories[categoryName].forEach(product => {
            product.category = categoryName;
            products.push(product);
        });
    }
    
    // Store all products under the user's email
    allProducts[userEmail] = products;
    localStorage.setItem('sellerProducts', JSON.stringify(allProducts));
    
    console.log(`✓ Added ${products.length} products across ${Object.keys(categories).length} categories`);
    
    // Step 4: Create category-specific storage
    for (let categoryName in categories) {
        const categoryKey = `seller_products_${categoryName}`;
        localStorage.setItem(categoryKey, JSON.stringify(categories[categoryName]));
        console.log(`✓ Added ${categories[categoryName].length} products to ${categoryName}`);
    }
    
    console.log('');
    console.log('✅ Demo Store Setup Complete!');
    console.log('');
    console.log('Store Details:');
    console.log('- Store Name: Premium Demo Store');
    console.log('- Owner Email: demo@stabledrop.com');
    console.log('- Total Products: ' + products.length);
    console.log('- Categories: ' + Object.keys(categories).join(', '));
    console.log('');
    console.log('You can now:');
    console.log('1. Visit seller-dashboard.html to see the store');
    console.log('2. Visit buyhomepage.html and browse categories to see products');
    console.log('3. Products are immediately available in all categories');
    console.log('');
}

// Execute the setup
setupDemoStore();

// Alternative: Create a simpler initialization for direct use
window.initializeDemoStoreProducts = function() {
    console.log('Initializing demo store products on page...');
    
    // Set user session
    sessionStorage.setItem('userEmail', 'demo@stabledrop.com');
    
    // Create store
    const storeData = {
        storeName: 'Premium Demo Store',
        storeUrl: 'premium-demo-store',
        storeDescription: 'A comprehensive demo store showcasing all product categories',
        storeCategory: 'Multi-Category',
        ownerName: 'Demo Owner',
        ownerEmail: 'demo@stabledrop.com',
        ownerPhone: '+91 9999999999',
        country: 'India',
        state: 'Maharashtra',
        city: 'Mumbai',
        address: '123 Demo Street',
        zipcode: '400001',
        storeBio: 'Premium Demo Store with all categories'
    };
    
    localStorage.setItem('storeData', JSON.stringify(storeData));
    
    // Create products
    const allProducts = {};
    allProducts['demo@stabledrop.com'] = [
        // WATCHES
        { id: 101, title: 'Classic Analog Watch', price: 2499, category: 'watches', style: 'Casual', image: 'watch.jpg', description: 'Elegant watch' },
        { id: 102, title: 'Sports Digital Watch', price: 3999, category: 'watches', style: 'Sports', image: 'watch.jpg', description: 'Sport watch' },
        { id: 103, title: 'Formal Business Watch', price: 12999, category: 'watches', style: 'Formal', image: 'watch.jpg', description: 'Formal watch' },
        
        // SHOES
        { id: 201, title: 'Classic Canvas Sneakers', price: 1999, category: 'shoes', type: 'Casual', image: 'shoe.jpg', description: 'Canvas shoes' },
        { id: 202, title: 'Chelsea Boots', price: 5999, category: 'shoes', type: 'Formal', image: 'shoe.jpg', description: 'Formal boots' },
        { id: 203, title: 'Running Shoes', price: 2499, category: 'shoes', type: 'Sports', image: 'shoe.jpg', description: 'Sport shoes' },
        
        // CLOTHES
        { id: 301, title: 'Cotton T-Shirt', price: 599, category: 'clothes', occasion: 'Casual', image: 'tshirt.jpg', description: 'Basic tee' },
        { id: 302, title: 'Office Shirt', price: 1999, category: 'clothes', occasion: 'Formal', image: 'shirt.jpg', description: 'Formal shirt' },
        { id: 303, title: 'Gym T-Shirt', price: 1299, category: 'clothes', occasion: 'Sports', image: 'gym.jpg', description: 'Athletic wear' },
        
        // BOOKS
        { id: 401, title: 'Adventure Novel', price: 299, category: 'books', genre: 'Fiction', image: 'book.jpg', description: 'Great story' },
        { id: 402, title: 'Business Guide', price: 599, category: 'books', genre: 'Non-Fiction', image: 'book.jpg', description: 'Business book' },
        { id: 403, title: 'Self Help Book', price: 449, category: 'books', genre: 'Self-Help', image: 'book.jpg', description: 'Life improvement' },
        
        // ELECTRONICS
        { id: 501, title: 'Headphones', price: 1999, category: 'electronics', type: 'Audio', image: 'headphone.jpg', description: 'Quality audio' },
        { id: 502, title: 'Phone Charger', price: 799, category: 'electronics', type: 'Charging', image: 'charger.jpg', description: 'Fast charger' },
        { id: 503, title: 'Wireless Keyboard', price: 2999, category: 'electronics', type: 'Computing', image: 'keyboard.jpg', description: 'Mechanical keyboard' },
        
        // HOME & GARDEN
        { id: 601, title: 'Dining Chair', price: 2499, category: 'home-garden', type: 'Furniture', image: 'chair.jpg', description: 'Comfortable chair' },
        { id: 602, title: 'Wall Clock', price: 599, category: 'home-garden', type: 'Decor', image: 'clock.jpg', description: 'Modern clock' },
        { id: 603, title: 'Garden Shovel', price: 499, category: 'home-garden', type: 'Tools', image: 'shovel.jpg', description: 'Garden tool' },
        
        // SPORTS & OUTDOORS
        { id: 701, title: 'Yoga Mat', price: 799, category: 'sports-outdoors', activity: 'Fitness', image: 'mat.jpg', description: 'Exercise mat' },
        { id: 702, title: 'Bicycle Helmet', price: 1299, category: 'sports-outdoors', activity: 'Cycling', image: 'helmet.jpg', description: 'Safety helmet' },
        { id: 703, title: 'Hiking Backpack', price: 3999, category: 'sports-outdoors', activity: 'Hiking', image: 'backpack.jpg', description: 'Travel pack' },
        
        // BEAUTY & CARE
        { id: 801, title: 'Face Wash', price: 299, category: 'beauty-care', type: 'Skincare', image: 'facewash.jpg', description: 'Gentle cleanser' },
        { id: 802, title: 'Shampoo', price: 199, category: 'beauty-care', type: 'Haircare', image: 'shampoo.jpg', description: 'Hair care' },
        { id: 803, title: 'Lipstick', price: 299, category: 'beauty-care', type: 'Makeup', image: 'lipstick.jpg', description: 'Color cosmetic' },
        
        // TOYS & GAMES
        { id: 901, title: 'Puzzle', price: 399, category: 'toys-games', type: 'Educational', image: 'puzzle.jpg', description: 'Brain puzzle' },
        { id: 902, title: 'Action Figures', price: 599, category: 'toys-games', type: 'Figures', image: 'figure.jpg', description: 'Character set' },
        { id: 903, title: 'Board Game', price: 799, category: 'toys-games', type: 'Games', image: 'game.jpg', description: 'Family game' }
    ];
    
    localStorage.setItem('sellerProducts', JSON.stringify(allProducts));
    
    console.log('✅ Demo store initialized with 27 products!');
};

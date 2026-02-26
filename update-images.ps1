$filePath = 'c:\Users\ssame\OneDrive\Web Development Faiz\js\categoryFilters.js'
$content = Get-Content $filePath -Raw

# Simple global replacements by category
$content = $content -replace "title: 'Basic Cotton T-Shirt'[^}]*image: 'product-image\.jpg'", "title: 'Basic Cotton T-Shirt', price: 599, occasion: 'Casual Wear', budget: 'Budget (Under ₹1,000)', fit: 'Regular Fit', image: 'tshirt-basic.jpg'"

# Replace remaining product-image.jpg with smart defaults
$content = $content -replace "'product-image\.jpg'", "'product-photo.jpg'"

# Now do more targeted replacements for key products
$patterns = @{
    "title: 'Formal" = "shirt-formal.jpg"
    "title: 'Party Dress" = "dress-party.jpg"
    "title: 'Comfort Shorts" = "shorts.jpg"
    "title: 'Sport Jersey" = "jersey-sport.jpg"
    "title: 'Jeans" = "jeans.jpg"
    "title: 'Saree" = "saree.jpg"
    "title: 'Kurta" = "kurta.jpg"
    "title: 'Fiction" = "book-fiction.jpg"
    "title: 'Non-Fiction" = "book-nonfiction.jpg"
    "title: 'Self-Help" = "book-selfhelp.jpg"
    "title: 'Educational" = "book-educational.jpg"
    "title: 'eBook" = "ebook.jpg"
    "title: 'Audiobook" = "audiobook.jpg"
    "title: 'Hardcover" = "book-hardcover.jpg"
    "title: 'Paperback" = "book-paperback.jpg"
    "title: 'Headphones" = "headphones.jpg"
    "title: 'AirPods" = "earbuds-premium.jpg"
    "title: 'HomePod" = "speaker-smart.jpg"
    "title: 'Charger" = "charger.jpg"
    "title: 'Power Bank" = "power-bank.jpg"
    "title: 'Laptop" = "laptop.jpg"
    "title: 'Keyboard" = "keyboard.jpg"
    "title: 'Mouse" = "mouse.jpg"
    "title: 'Smart" = "smarthome.jpg"
    "title: 'Sofa" = "sofa.jpg"
    "title: 'Table" = "table.jpg"
    "title: 'Chair" = "chair.jpg"
    "title: 'Shelf" = "shelf.jpg"
    "title: 'Cabinet" = "cabinet.jpg"
    "title: 'Wall" = "wall-art.jpg"
    "title: 'Chandelier" = "chandelier.jpg"
    "title: 'Yoga" = "yoga-mat.jpg"
    "title: 'Dumbbells" = "dumbbells.jpg"
    "title: 'Gym" = "gym-equipment.jpg"
    "title: 'Bike" = "bicycle.jpg"
    "title: 'Cycling" = "cycling-gear.jpg"
    "title: 'Hiking" = "hiking-boots.jpg"
    "title: 'Backpack" = "backpack.jpg"
    "title: 'Swimming" = "swimming-gear.jpg"
    "title: 'Snorkel" = "snorkel-set.jpg"
    "title: 'Face" = "skincare.jpg"
    "title: 'Serum" = "serum.jpg"
    "title: 'Shampoo" = "shampoo.jpg"
    "title: 'Hair" = "hair-care.jpg"
    "title: 'Foundation" = "makeup-foundation.jpg"
    "title: 'Lipstick" = "lipstick.jpg"
    "title: 'Eyeshadow" = "makeup-palette.jpg"
    "title: 'Makeup" = "makeup-set.jpg"
    "title: 'Razor" = "razor.jpg"
    "title: 'Soap" = "soap.jpg"
    "title: 'Grooming" = "grooming-kit.jpg"
    "title: 'Building" = "building-blocks.jpg"
    "title: 'Action Figure" = "action-figure.jpg"
    "title: 'Board Game" = "board-game.jpg"
    "title: 'Chess" = "chess-set.jpg"
    "title: 'LEGO" = "lego-set.jpg"
    "title: 'Puzzle" = "puzzle.jpg"
    "title: 'RC Car" = "rc-car.jpg"
    "title: 'STEM" = "stem-kit.jpg"
}

foreach ($pattern in $patterns.Keys) {
    $imageName = $patterns[$pattern]
    $content = $content -replace "(?<=$pattern[^}]{0,150})image: 'product-photo\.jpg'", "image: '$imageName'"
}

$content | Set-Content $filePath
Write-Host "Image replacements completed successfully"

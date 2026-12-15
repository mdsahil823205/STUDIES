export const productData = Array.from({ length: 1000 }, (_, i) => {
  const brands = [
    "Apple", "Samsung", "Sony", "Boat", "Nike", "Adidas", "Dell", "HP",
    "Lenovo", "Asus", "OnePlus", "Xiaomi", "Realme", "Puma", "JBL", "Logitech",
    "Canon", "Nikon", "LG", "Whirlpool", "Philips", "Bosch", "Fossil", "Casio", "Zara"
  ];
  const categories = [
    "Smartwatch", "Wireless Earbuds", "Gaming Laptop", "Running Shoes", "Smartphone",
    "Travel Backpack", "4K Monitor", "Mechanical Keyboard", "Bluetooth Speaker", "Power Bank",
    "DSLR Camera", "Smart TV", "Air Fryer", "Trimmer", "Analog Watch",
    "Denim Jacket", "Wireless Mouse", "Noise Cancelling Headphones", "Tablet", "Fitness Band",
    "Microwave Oven", "Coffee Maker", "Sunglasses", "Sneakers", "Desk Lamp",
    "USB-C Hub", "External SSD", "Webcam", "Microphone", "Gaming Chair",
    "Water Bottle", "Yoga Mat", "Hair Dryer", "Electric Kettle", "Router",
    "Projector", "Graphic Tablet", "VR Headset", "Soundbar", "Action Camera"
  ];

  const brand = brands[i % brands.length];
  const category = categories[Math.floor(i / brands.length) % categories.length];
  return `${brand} ${category} ${i + 1}`;
});
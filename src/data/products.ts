export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  description: string;
  features: string[];
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=wireless%20bluetooth%20headphones%20black%20modern%20sleek%20design%20product%20photography%20white%20background&image_size=square",
    rating: 4.5,
    reviews: 128,
    category: "electronics",
    description: "Premium wireless headphones with active noise cancellation and 30-hour battery life.",
    features: ["Active Noise Cancellation", "30-hour battery", "Bluetooth 5.0", "Comfortable fit"],
    inStock: true
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 199.99,
    originalPrice: 249.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20fitness%20watch%20black%20modern%20sleek%20design%20product%20photography%20white%20background&image_size=square",
    rating: 4.3,
    reviews: 89,
    category: "electronics",
    description: "Advanced fitness tracking with heart rate monitoring and GPS.",
    features: ["Heart rate monitor", "GPS tracking", "Water resistant", "7-day battery"],
    inStock: true
  },
  {
    id: 3,
    name: "Organic Cotton T-Shirt",
    price: 24.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=organic%20cotton%20t-shirt%20white%20casual%20comfortable%20product%20photography%20white%20background&image_size=square",
    rating: 4.7,
    reviews: 156,
    category: "clothing",
    description: "Comfortable organic cotton t-shirt perfect for everyday wear.",
    features: ["100% organic cotton", "Soft fabric", "Machine washable", "Sustainable"],
    inStock: true
  },
  {
    id: 4,
    name: "Ergonomic Office Chair",
    price: 299.99,
    originalPrice: 399.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=ergonomic%20office%20chair%20black%20mesh%20modern%20professional%20product%20photography%20white%20background&image_size=square",
    rating: 4.6,
    reviews: 203,
    category: "home",
    description: "Professional ergonomic office chair with lumbar support and adjustable height.",
    features: ["Lumbar support", "Adjustable height", "Breathable mesh", "360° swivel"],
    inStock: true
  },
  {
    id: 5,
    name: "Yoga Mat Premium",
    price: 39.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=yoga%20mat%20purple%20premium%20non-slip%20exercise%20product%20photography%20white%20background&image_size=square",
    rating: 4.4,
    reviews: 67,
    category: "sports",
    description: "Premium non-slip yoga mat with extra cushioning for comfortable practice.",
    features: ["Non-slip surface", "Extra cushioning", "Eco-friendly", "Easy to clean"],
    inStock: true
  },
  {
    id: 6,
    name: "Wireless Phone Charger",
    price: 34.99,
    originalPrice: 49.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=wireless%20phone%20charger%20black%20modern%20sleek%20design%20product%20photography%20white%20background&image_size=square",
    rating: 4.2,
    reviews: 94,
    category: "electronics",
    description: "Fast wireless charging pad compatible with all Qi-enabled devices.",
    features: ["Fast charging", "Qi compatible", "LED indicator", "Slim design"],
    inStock: true
  },
  {
    id: 7,
    name: "Running Shoes",
    price: 89.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=running%20shoes%20blue%20white%20athletic%20sport%20product%20photography%20white%20background&image_size=square",
    rating: 4.5,
    reviews: 142,
    category: "sports",
    description: "Lightweight running shoes with excellent cushioning and support.",
    features: ["Lightweight", "Breathable mesh", "Cushioned sole", "Durable"],
    inStock: true
  },
  {
    id: 8,
    name: "Coffee Maker",
    price: 129.99,
    originalPrice: 159.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=coffee%20maker%20black%20stainless%20steel%20modern%20product%20photography%20white%20background&image_size=square",
    rating: 4.3,
    reviews: 76,
    category: "home",
    description: "Programmable coffee maker with built-in grinder and thermal carafe.",
    features: ["Built-in grinder", "Programmable", "Thermal carafe", "12-cup capacity"],
    inStock: true
  },
  {
    id: 9,
    name: "Galaxy S Ultra",
    price: 1199.99,
    originalPrice: 1299.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=smartphone%20android%20flagship%20galaxy%20ultra%20black%20sleek%20modern%20product%20photography%20white%20background&image_size=square",
    rating: 4.7,
    reviews: 312,
    category: "phones",
    description: "Flagship Android phone with 120Hz display and pro-grade triple camera.",
    features: ["120Hz AMOLED", "Triple camera", "Snapdragon flagship", "5000mAh battery"],
    inStock: true
  },
  {
    id: 10,
    name: "iPhone Pro Max",
    price: 1299.99,
    originalPrice: 1399.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=smartphone%20apple%20iphone%20pro%20max%20graphite%20sleek%20modern%20product%20photography%20white%20background&image_size=square",
    rating: 4.8,
    reviews: 421,
    category: "phones",
    description: "Premium smartphone with ProMotion display and advanced triple-camera system.",
    features: ["ProMotion 120Hz", "Triple camera", "A-series chip", "MagSafe"],
    inStock: true
  },
  {
    id: 11,
    name: "Pixel Pro",
    price: 999.99,
    originalPrice: 1099.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=smartphone%20google%20pixel%20pro%20black%20sleek%20modern%20product%20photography%20white%20background&image_size=square",
    rating: 4.6,
    reviews: 284,
    category: "phones",
    description: "AI-powered smartphone with exceptional computational photography and clean software.",
    features: ["Tensor chipset", "AI camera", "120Hz OLED", "5000mAh battery"],
    inStock: true
  },
  {
    id: 12,
    name: "OnePlus Flagship",
    price: 849.99,
    originalPrice: 899.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=smartphone%20oneplus%20flagship%20black%20sleek%20modern%20product%20photography%20white%20background&image_size=square",
    rating: 4.5,
    reviews: 198,
    category: "phones",
    description: "Fast and smooth performance with 120Hz display and ultra-fast charging.",
    features: ["120Hz AMOLED", "80W charging", "Snapdragon flagship", "OxygenOS"],
    inStock: true
  },
  {
    id: 13,
    name: "Split AC 1.5 Ton Inverter",
    price: 599.99,
    originalPrice: 699.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=split%20air%20conditioner%20indoor%20unit%20white%20modern%20minimal%20product%20photography%20white%20background&image_size=square",
    rating: 4.4,
    reviews: 167,
    category: "appliances",
    description: "Energy-efficient inverter AC with fast cooling and silent operation.",
    features: ["Inverter compressor", "5-star rating", "Silent mode", "Fast cooling"],
    inStock: true
  },
  {
    id: 14,
    name: "Window AC 1 Ton",
    price: 399.99,
    originalPrice: 449.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=window%20air%20conditioner%20white%20compact%20modern%20product%20photography%20white%20background&image_size=square",
    rating: 4.1,
    reviews: 94,
    category: "appliances",
    description: "Compact window AC with turbo cool and sleep mode for comfort.",
    features: ["Energy efficient", "Turbo cool", "Sleep mode", "Copper condenser"],
    inStock: true
  },
  {
    id: 15,
    name: "Double Door Fridge 350L",
    price: 749.99,
    originalPrice: 849.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=refrigerator%20double%20door%20stainless%20steel%20modern%20kitchen%20product%20photography%20white%20background&image_size=square",
    rating: 4.3,
    reviews: 138,
    category: "appliances",
    description: "Frost-free refrigerator with inverter compressor and convertible modes.",
    features: ["Frost-free", "Inverter compressor", "Toughened glass shelves", "Convertible modes"],
    inStock: true
  },
  {
    id: 16,
    name: "Side-by-Side Fridge 550L",
    price: 999.99,
    originalPrice: 1199.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=refrigerator%20side%20by%20side%20black%20stainless%20steel%20modern%20product%20photography%20white%20background&image_size=square",
    rating: 4.5,
    reviews: 211,
    category: "appliances",
    description: "Large capacity fridge with water dispenser and multi-airflow cooling.",
    features: ["Water dispenser", "Multi-airflow", "LED lighting", "No frost"],
    inStock: true
  },
  {
    id: 17,
    name: "4K LED TV 55-inch",
    price: 599.99,
    originalPrice: 699.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=4k%20tv%2055%20inch%20black%20slim%20bezel%20modern%20product%20photography%20white%20background&image_size=square",
    rating: 4.4,
    reviews: 176,
    category: "tv",
    description: "Ultra HD smart TV with HDR10 and Dolby Audio in a bezel-less design.",
    features: ["4K UHD", "HDR10", "Dolby Audio", "Bezel-less design"],
    inStock: true
  },
  {
    id: 18,
    name: "OLED TV 65-inch",
    price: 1799.99,
    originalPrice: 1999.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=oled%20tv%2065%20inch%20black%20ultra%20thin%20modern%20product%20photography%20white%20background&image_size=square",
    rating: 4.7,
    reviews: 245,
    category: "tv",
    description: "Premium OLED TV with deep blacks, Dolby Vision and immersive sound.",
    features: ["OLED panel", "Dolby Vision", "Dolby Atmos", "Slim design"],
    inStock: true
  },
  {
    id: 19,
    name: "Smart TV 43-inch",
    price: 399.99,
    originalPrice: 449.99,
    image: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20tv%2043%20inch%20black%20slim%20modern%20product%20photography%20white%20background&image_size=square",
    rating: 4.2,
    reviews: 132,
    category: "tv",
    description: "Compact smart TV with built-in apps, voice remote and Wi‑Fi.",
    features: ["Full HD", "Built-in apps", "Voice remote", "Wi‑Fi"],
    inStock: true
  }
];

export const getProductsByCategory = (category: string) => {
  return products.filter(product => product.category === category);
};

export const getProductById = (id: number) => {
  return products.find(product => product.id === id);
};

export const getFeaturedProducts = () => {
  return products.slice(0, 4);
};

export const getNewArrivals = () => {
  return products.slice(4, 8);
};

// ============================================
// DRESSIFY – PRODUCT DATA
// ============================================

const PRODUCTS = [
  {
    id: 1,
    name: "Luxe Silk Kurta",
    category: "Women",
    actualPrice: 799,
    discountPercent: 50,
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
      "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&q=80"
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    badge: "Bestseller",
    description: "Elegant silk kurta with intricate embroidery. Perfect for festive occasions and casual wear."
  },
  {
    id: 2,
    name: "Urban Slim Chinos",
    category: "Men",
    actualPrice: 899,
    discountPercent: 40,
    images: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
      "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=600&q=80"
    ],
    sizes: ["28", "30", "32", "34", "36", "38"],
    badge: "New",
    description: "Premium slim-fit chinos crafted from stretch cotton. All-day comfort meets sharp style."
  },
  {
    id: 3,
    name: "Boho Floral Dress",
    category: "Women",
    actualPrice: 999,
    discountPercent: 60,
    images: [
      "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=600&q=80",
      "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=600&q=80",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80",
      "https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=600&q=80"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: "Hot Deal",
    description: "Breezy floral midi dress with adjustable waist. Your perfect summer companion."
  },
  {
    id: 4,
    name: "Classic Oxford Shirt",
    category: "Men",
    actualPrice: 799,
    discountPercent: 50,
    images: [
      "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80",
      "https://images.unsplash.com/photo-1602810316693-3667c854239a?w=600&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&q=80",
      "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=600&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: "Classic",
    description: "Timeless Oxford shirt in premium cotton. From boardroom to brunch, always on point."
  },
  {
    id: 5,
    name: "Pastel Crop Hoodie",
    category: "Women",
    actualPrice: 899,
    discountPercent: 40,
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80",
      "https://images.unsplash.com/photo-1594938374182-a55e8e2f5177?w=600&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: "Trending",
    description: "Soft pastel crop hoodie with kangaroo pocket. Street style meets cozy comfort."
  },
  {
    id: 6,
    name: "Denim Trucker Jacket",
    category: "Unisex",
    actualPrice: 999,
    discountPercent: 60,
    images: [
      "https://images.unsplash.com/photo-1601333144130-8cbb312386b6?w=600&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: "Must Have",
    description: "Heavy-weight denim trucker jacket with contrast stitching. A wardrobe essential."
  }
];

// Price calculation helper
function getMRPPrice(actualPrice, discountPercent) {
  return Math.round(actualPrice / (1 - discountPercent / 100));
}

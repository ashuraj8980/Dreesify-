# 🛍️ Dressify – Fashion E-commerce Website

A fully functional fashion e-commerce website built with HTML, CSS, and JavaScript.

## 📁 File Structure

```
dressify/
├── index.html          ← Homepage (catalog + hero)
├── product.html        ← Product detail page (image slider, size selector)
├── checkout.html       ← Checkout + bill + order confirmation
├── css/
│   ├── style.css       ← Main styles (navbar, hero, catalog, cart)
│   ├── product.css     ← Product page styles
│   └── checkout.css    ← Checkout page styles
├── js/
│   ├── products.js     ← Product data (prices, images, sizes)
│   ├── cart.js         ← Cart logic (add, remove, qty, sidebar)
│   ├── main.js         ← Homepage rendering
│   ├── product.js      ← Product page (slider, size selection)
│   └── checkout.js     ← Checkout logic (bill, payment, order)
└── README.md
```

## ✨ Features

- 🏠 **Homepage** – 6 product catalog with hero banner
- 💰 **Smart Pricing** – Actual price shown, MRP calculated from discount %
- 🛍️ **Cart Sidebar** – Add to cart with size selection, quantity controls
- 📸 **Product Page** – 4-image slider with keyboard navigation
- 📦 **Size Selection** – Per product size picker
- 💳 **Checkout** – Full form with address, COD & online payment
- 🎉 **30% Online Discount** – Applied automatically on online payment
- 🧾 **Bill Generation** – Complete order confirmation with order ID
- 📱 **Responsive** – Works on mobile, tablet, desktop

## 🚀 Deploy on GitHub Pages

1. Create a new GitHub repository
2. Upload all files (maintaining folder structure)
3. Go to **Settings → Pages**
4. Set source to `main` branch, `/ (root)` folder
5. Click **Save** – your site is live!

## 🎨 Customization

- Edit product data in `js/products.js`
- Change colors in `css/style.css` (`:root` variables)
- Update store name in all HTML files

## 💡 Pricing Logic

```
MRP = actualPrice / (1 - discountPercent/100)
```

Example: ₹799 actual price with 50% off → MRP = ₹1,598

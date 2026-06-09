# 🌿 Paradise Nursery

## Project Name: Paradise Nursery Shopping Application

A dynamic e-commerce web application for browsing and purchasing houseplants, built with React and Redux.

## Features

- Browse 18+ unique houseplants grouped into 3 categories
- Add plants to a shopping cart
- Manage cart items: increase/decrease quantity, remove items
- Dynamic cart count in navbar
- Responsive design with a beautiful nature-inspired UI

## Tech Stack

- **React 18** – UI components
- **Redux Toolkit** – State management (shopping cart)
- **React-Redux** – Connecting React with Redux store
- **CSS3** – Custom styling with animations

## Getting Started

```bash
npm install
npm start
```

## Project Structure

```
paradise-nursery/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AboutUs.jsx
│   │   ├── CartItem.jsx
│   │   └── ProductList.jsx
│   ├── store/
│   │   ├── CartSlice.jsx
│   │   └── store.js
│   ├── App.jsx
│   ├── App.css
│   └── index.js
└── README.md
```

## Pages

1. **Landing Page** – Company name, tagline, and "Get Started" button
2. **About Us** – Company story and mission
3. **Product Listing** – Browse plants by category, add to cart
4. **Shopping Cart** – Review items, adjust quantities, checkout

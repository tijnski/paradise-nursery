# Paradise Nursery

Paradise Nursery is a React shopping application for houseplants, built for the IBM Developing Front-End Apps with React course.

## Features

- Landing page with a background image, company name, About Us paragraph and a Get Started button
- Product listing page with 18 plants in three categories (Air Purifying, Aromatic, Low Maintenance Succulents)
- Add to Cart buttons that disable once a plant is in the cart
- Navbar on every page with Home, Plants and Cart links and a live cart item counter
- Shopping cart page with thumbnails, unit prices, per-plant totals, increase / decrease / delete buttons, the total cart amount, a Continue Shopping button and a Checkout button that shows Coming Soon
- State management with Redux Toolkit (CartSlice.jsx)

## Run locally

    npm install
    npm run dev

## Deployment

The app is deployed with GitHub Pages through the GitHub Actions workflow in .github/workflows/deploy.yml.

# Assignment 10 - Product Listing Using React

## Description

Priya Stores is a responsive product listing application built with React and Vite. The app fetches products from the Fake Store API, normalizes the API response into a consistent application data model, and allows users to search, filter, sort, and manage a simple shopping cart.

The project is intentionally built with plain React, JavaScript, and CSS so it clearly demonstrates core React concepts without extra state-management or UI libraries.

## Features

- Product listing from a remote API
- Real-time product search
- Dynamic category filtering
- Price and name sorting
- Add to cart
- Duplicate cart item prevention
- Remove from cart
- Cart count in the navbar
- Cart total calculation
- Cart drawer overlay
- Loading state
- API failure fallback message
- Empty search/filter result message
- Responsive layout for desktop, tablet, and mobile

## Technologies

- React
- JavaScript
- Vite
- CSS
- Fake Store API

## API

Products are fetched from:

```text
https://fakestoreapi.com/products
```

The API returns products using this structure:

```javascript
{
  id,
  title,
  price,
  category,
  description,
  image
}
```

The application normalizes the response in `src/data/products.js` so the rest of the app uses a consistent structure:

```javascript
{
  id,
  name,
  price,
  category,
  image,
  description
}
```

This avoids component-level confusion between `title` and `name`, and fixes search errors caused by trying to call string methods on missing fields.

## Project Structure

```text
ProductList/
├── src/
│   ├── components/
│   │   ├── Cart.jsx
│   │   ├── FilterSort.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductList.jsx
│   │   └── SearchBar.jsx
│   ├── data/
│   │   └── products.js
│   ├── styles/
│   │   ├── Cart.css
│   │   ├── Filter.css
│   │   ├── Navbar.css
│   │   ├── ProductCard.css
│   │   ├── ProductList.css
│   │   └── Search.css
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md
```

## Application Architecture

The application follows a simple parent-to-child data flow.

`App.jsx` owns the main state:

- `products`
- `cart`
- `searchText`
- `selectedCategory`
- `sortOrder`
- `showCart`
- `loading`
- `error`

Child components receive data and event handlers through props.

```text
App.jsx
│
├── Navbar
│   └── receives cart count and cart click handler
│
├── SearchBar
│   └── receives search text and search updater
│
├── FilterSort
│   └── receives categories, selected category, sort order, and reset handler
│
├── ProductList
│   └── receives processed products and add-to-cart handler
│
├── ProductCard
│   └── receives one product and add-to-cart handler
│
└── Cart
    └── receives cart items, remove handler, and close handler
```

This keeps shared application state in one place and prevents duplicated cart or product state inside child components.

## Data Loading Flow

1. `App.jsx` renders for the first time.
2. `useEffect()` runs once after the initial render.
3. `loadProducts()` calls `getProducts()`.
4. `getProducts()` fetches data from the Fake Store API.
5. The API response is checked with `response.ok`.
6. API products are converted from `title` to `name`.
7. Normalized products are returned to `App.jsx`.
8. `products` state is updated with `setProducts(data)`.
9. The loading message is replaced by the product grid.

If the API request fails, `getProducts()` returns an empty array and the application displays a user-friendly error message instead of crashing.

## Product Processing Flow

The visible product list is created from the original `products` state without mutating it.

```text
products
  ↓
copy with spread syntax
  ↓
search by product name
  ↓
filter by selected category
  ↓
sort by price or name
  ↓
filteredProducts
  ↓
ProductList
  ↓
ProductCard
```

The processing logic uses:

- `filter()` for search
- `filter()` for category filtering
- `sort()` for ordering
- spread syntax `[...products]` to avoid mutating React state directly

## Search Flow

1. The user types in the search input.
2. `SearchBar` calls `setSearchText(event.target.value)`.
3. `App.jsx` re-renders with the new search value.
4. Products are filtered using `product.name.toLowerCase()`.
5. Matching products are displayed immediately.
6. If no products match, `ProductList` displays a no-products message.

Search is case-insensitive and controlled by React state.

## Filter And Sort Flow

Categories are generated dynamically from the fetched product data:

```javascript
const categories = [...new Set(products.map((product) => product.category))];
```

The category dropdown includes `All Categories` plus all unique API categories.

Sorting supports:

- Default
- Price: Low to High
- Price: High to Low
- Name: A-Z
- Name: Z-A

The reset button clears search, restores the category to `all`, and restores sorting to `default`.

## Cart Flow

1. The user clicks `Add To Cart` on a product card.
2. `ProductCard` calls `onAddToCart(product)`.
3. The handler runs in `App.jsx`.
4. The cart checks whether the product already exists using `some()`.
5. If the product is new, it is added to the cart.
6. If the product already exists, the cart is left unchanged.
7. The navbar cart count updates from `cart.length`.

Cart removal works by filtering out the selected product id:

```javascript
setCart((currentCart) =>
  currentCart.filter((product) => product.id !== productId)
);
```

The total is calculated inside `Cart.jsx` using `reduce()`:

```javascript
const total = cart.reduce((sum, product) => sum + product.price, 0);
```

## Component Responsibilities

### `App.jsx`

- Owns the main application state
- Loads products with `useEffect`
- Builds the filtered and sorted product list
- Handles cart add/remove logic
- Controls cart drawer visibility

### `products.js`

- Fetches product data
- Checks API response success
- Normalizes API fields
- Handles API errors gracefully

### `Navbar.jsx`

- Displays the store name
- Displays cart count
- Opens the cart drawer

### `SearchBar.jsx`

- Displays the controlled search input
- Updates search state as the user types
- Clears search text when requested

### `FilterSort.jsx`

- Displays category and sort dropdowns
- Updates filter and sort state
- Resets search, filter, and sort controls

### `ProductList.jsx`

- Renders the product grid
- Maps products to `ProductCard`
- Displays an empty-state message when no products match

### `ProductCard.jsx`

- Displays product image, name, category, description, and price
- Sends selected product data back to `App.jsx` when adding to cart

### `Cart.jsx`

- Displays cart items in a drawer
- Removes items from cart
- Displays empty cart state
- Calculates and displays total price

## React Concepts Demonstrated

- Functional components
- JSX
- Props
- `useState`
- `useEffect`
- Event handling with `onClick` and `onChange`
- Controlled form inputs
- List rendering with `map()`
- Searching/filtering with `filter()`
- Sorting with `sort()`
- Total calculation with `reduce()`
- Conditional rendering
- Parent-to-child data flow
- Child-to-parent communication through callback props

## Styling And Responsiveness

The app uses plain CSS split by component:

- CSS Grid for the product layout
- Flexbox for navbar, controls, and cart layout
- Media queries for tablet and mobile screens
- Hover and focus states for better interaction
- Responsive product columns:
  - Desktop: 4 columns
  - Tablet: 2-3 columns
  - Mobile: 1 column

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

Add the final deployment URL here.

## GitHub

Add the GitHub repository URL here.

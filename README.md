# CartCraft – MERN Stack Shopping Cart & Safe Checkout

CartCraft is a full-stack e-commerce shopping cart application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It provides secure user authentication, role-based access control, product management, shopping cart functionality, and a secure checkout system.

The project focuses on backend validation, server-side price calculation, stock management, safe order processing, and protection against duplicate checkout requests.

---

## 1. Project Objectives

The main objectives of CartCraft are:

- Build a full-stack e-commerce application using the MERN stack.
- Implement secure registration and login using JSON Web Tokens (JWT).
- Support two user roles: Admin and Customer.
- Allow Admin users to manage products.
- Allow Customers to browse products and manage their shopping carts.
- Validate cart quantities and product stock on the server.
- Calculate order subtotal, shipping charges, and total on the backend.
- Prevent overselling through atomic stock updates and database transactions.
- Prevent duplicate orders using idempotency keys.
- Allow Customers to view their orders and cancel eligible orders.
- Ensure Customers can only access their own carts and orders.

---

## 2. Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- dotenv
- cors

### Development Tools
- Visual Studio Code
- Thunder Client
- MongoDB Compass
- Git and GitHub
- npm

---

## 3. User Roles

### Admin
The Admin is responsible for product management.

Admin capabilities:
- Log in securely.
- Create new products.
- Specify product name, description, price, and stock.
- Manage product information through protected backend endpoints.

Admin accounts are created through a private database seeding script. Public registration does not allow users to select the Admin role.

### Customer
Customers can:
- Register and log in.
- Browse available products.
- Add products to their shopping cart.
- Update product quantities.
- Remove products from their cart.
- Complete checkout.
- View their order history.
- View individual order details.
- Cancel eligible orders.

---

## 4. Project Structure

```text
q3/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── productController.js
│   │   │   ├── cartController.js
│   │   │   └── orderController.js
│   │   │
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   │
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Product.js
│   │   │   ├── Cart.js
│   │   │   └── Order.js
│   │   │
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── productRoutes.js
│   │   │   ├── cartRoutes.js
│   │   │   └── orderRoutes.js
│   │   │
│   │   ├── seed/
│   │   │   └── adminSeed.js
│   │   │
│   │   ├── utils/
│   │   └── server.js
│   │
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md
```

*Note: The order-related files and remaining frontend folders will be added as development progresses.*

---

## 5. Implemented Features

### Authentication and Authorization
- Customer registration.
- User login.
- Password hashing using bcryptjs.
- JWT token generation.
- Protected API routes.
- Role-based authorization for Admin operations.
- Duplicate email validation.
- Private Admin account creation through a seed script.

### Product Management
- Admin-only product creation.
- Product name, description, price, stock, category, and image URL.
- Server-side validation of product information.
- Public endpoint for retrieving active products.

### Shopping Cart
- Individual server-side cart for each Customer.
- Add products to the cart.
- Increase quantity when adding an existing product.
- Update product quantity.
- Remove products from the cart.
- Validate quantities as positive whole numbers.
- Prevent cart quantities from exceeding available stock.
- Store product references and quantities rather than trusting browser-provided prices.

---

## 6. Planned Features

### Secure Checkout
The checkout system will:
- Calculate subtotal using current product prices stored in MongoDB.
- Calculate shipping charges on the backend.
- Calculate the final order total on the backend.
- Ignore any client-provided prices or totals.
- Use MongoDB transactions to ensure all-or-nothing stock updates.
- Reject checkout if any product has insufficient stock.
- Clear the Customer's cart only after a successful checkout.

### Idempotent Checkout
The checkout API will use an `Idempotency-Key` request header.

This will ensure:
- Repeated checkout requests using the same key return the same order.
- Double-clicking the Checkout button does not create duplicate orders.
- Retrying a failed network request does not result in duplicate stock deductions.

### Order Management
- Customers can view their own orders.
- Customers can view individual order details.
- Admin users can access order details.
- Customers can cancel eligible orders.
- Stock will be restored exactly once when an order is successfully cancelled.

### React Frontend
The frontend will provide:
- Registration and login pages.
- Product listing.
- Product cards with Add to Cart functionality.
- Shopping cart page.
- Quantity update and remove controls.
- Subtotal, shipping, and total display.
- Protected checkout functionality.
- Orders listing and order details.
- Order cancellation.

---

## 7. Shipping Calculation

Shipping charges are calculated according to the assignment's personalized rule.

| Condition | Shipping Charge |
|---|---:|
| Order subtotal below Rs. 1,198 | Rs. 248 |
| Order subtotal Rs. 1,198 or above | Free |

The server will calculate shipping using the order subtotal. The frontend will display the calculated amounts but will not determine the authoritative order total.

---

## 8. API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a Customer |
| POST | `/api/auth/login` | Log in a user |

### Products

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieve active products |
| POST | `/api/products` | Create a product (Admin only) |

### Shopping Cart

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/cart` | Get the logged-in Customer's cart |
| POST | `/api/cart/items` | Add a product to the cart |
| PATCH | `/api/cart/items/:productId` | Update cart item quantity |
| DELETE | `/api/cart/items/:productId` | Remove a cart item |

### Orders

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/checkout` | Create an order through secure checkout |
| GET | `/api/orders` | Retrieve the logged-in Customer's orders |
| GET | `/api/orders/:id` | Retrieve an individual order |
| POST | `/api/orders/:id/cancel` | Cancel an eligible order |

*Order endpoints will be completed during the order-management stage.*

---

## 9. Installation and Setup

### Prerequisites

Install the following software:

- Node.js
- npm
- MongoDB Community Server
- MongoDB Compass
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd q3
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the `server` folder.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/cartcraft
CLIENT_URL=http://localhost:5173
JWT_SECRET=YOUR_LONG_RANDOM_SECRET

ADMIN_NAME=CartCraft Admin
ADMIN_EMAIL=admin@cartcraft.com
ADMIN_PASSWORD=YOUR_STRONG_ADMIN_PASSWORD
```

Replace the placeholder secrets and credentials with your own values.

**Important:** Never upload the `.env` file to GitHub.

### Step 4: Start MongoDB

Make sure your local MongoDB server is running.

Open MongoDB Compass and connect to:

```text
mongodb://127.0.0.1:27017
```

The application uses the `cartcraft` database.

**Database requirement:** The checkout and cancellation implementation uses MongoDB transactions. The local MongoDB server must be configured as a replica set before those features can run.

### Step 5: Create the Admin Account

From the `server` directory:

```bash
npm run seed:admin
```

This creates the Admin account using the credentials configured in `.env`.

### Step 6: Start the Backend

From the `server` directory:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### Step 7: Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### Step 8: Start the Frontend

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

---

## 10. Testing

Backend API endpoints are tested using Thunder Client in Visual Studio Code.

MongoDB Compass is used to inspect stored documents and verify database changes.

The testing process covers:

- Customer registration and login.
- Duplicate email rejection.
- Password hashing.
- Admin-only product creation.
- Unauthorized access rejection.
- Product listing.
- Adding products to the cart.
- Cart quantity validation.
- Stock validation.
- Checkout total calculation.
- Insufficient-stock checkout rejection.
- All-or-nothing stock updates.
- Repeated checkout requests with the same idempotency key.
- Order ownership protection.
- Order cancellation and stock restoration.

---

## 11. Security and Data Integrity

CartCraft follows several important security and data-integrity practices:

- Passwords are hashed before being saved.
- JWT authentication protects private routes.
- Admin operations require Admin authorization.
- Customers can access only their own carts and orders.
- Product prices are retrieved from the database rather than trusted from the frontend.
- Cart quantities are validated on the backend.
- Checkout calculations are performed on the server.
- Database transactions protect stock consistency during checkout and cancellation.
- Idempotency prevents duplicate order processing.

---

## 12. Author

**Project:** CartCraft – MERN Stack Shopping Cart & Safe Checkout

**Assignment:** MERN Stack Web Development – Final Examination

**Roll Number:** HM-2025-1000-198

**Technologies:** MongoDB, Express.js, React.js, Node.js

---

## 13. Conclusion

CartCraft demonstrates the development of a full-stack e-commerce application using the MERN stack. Its main focus is secure authentication, role-based product management, server-side cart handling, reliable checkout, stock consistency, and safe order processing.

The project is designed to demonstrate practical full-stack development skills while following the security and business rules specified in the examination assignment.

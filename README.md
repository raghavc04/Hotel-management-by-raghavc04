# Hotel Management System

A full-stack hotel booking platform that allows hotel owners to manage their properties and users to browse and book rooms. Built with React, Express.js, MongoDB, and Clerk authentication.

## 🚀 Features

- **User Authentication**: Secure authentication via Clerk
- **User Roles**:
  - Regular users can browse hotels, view room details, and make bookings
  - Hotel owners can register hotels, add rooms, and manage their listings
- **Hotel Management**: Hotel owners can register hotels with full details
- **Room Management**: Add rooms with amenities, images, pricing, and availability
- **Booking System**: Users can book rooms with check-in/check-out dates
- **Payment Integration**: Stripe payment processing for secure online payments
- **Image Upload**: Cloudinary integration for storing room/hotel images
- **Email Notifications**: Automated email confirmations for bookings
- **Recent Searches**: Track user's recently searched cities
- **Responsive Design**: Modern UI built with Tailwind CSS

## 📋 Tech Stack

### Frontend (Client)
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **React Router DOM** - Client-side routing
- **Clerk React** - Authentication
- **Axios** - HTTP client
- **React Hot Toast** - Toast notifications

### Backend (Server)
- **Express.js** - Web framework
- **MongoDB** - Database (via Mongoose)
- **Clerk Backend** - Authentication & webhooks
- **Stripe** - Payment processing
- **Cloudinary** - Cloud image storage
- **Nodemailer** - Email sending
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account (or local MongoDB)
- Clerk account
- Stripe account
- Cloudinary account
- SMTP service (e.g., Brevo/Sendinblue)

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd Hotel-management-by-raghavc04
```

### Step 2: Install Server Dependencies

Navigate to the Server directory and install dependencies:

```bash
cd Server
npm install
```

**Server Dependencies:**
- `@clerk/backend` - Clerk backend SDK
- `@clerk/express` - Clerk Express middleware
- `cloudinary` - Cloud image storage
- `cors` - CORS middleware
- `dotenv` - Environment variables
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `multer` - File upload handling
- `nodemailer` - Email sending
- `stripe` - Payment processing
- `svix` - Webhook signature verification
- `nodemon` - Dev server (devDependency)

### Step 3: Install Client Dependencies

Navigate to the Client directory and install dependencies:

```bash
cd ../Client
npm install
```

**Client Dependencies:**
- `@clerk/clerk-react` - Clerk React SDK
- `@tailwindcss/vite` - Tailwind CSS for Vite
- `axios` - HTTP client
- `dotenv` - Environment variables
- `react` - React library
- `react-dom` - React DOM
- `react-hot-toast` - Toast notifications
- `react-router-dom` - React Router
- `tailwindcss` - CSS framework

### Step 4: Configure Environment Variables

#### Server Environment Variables

Create a `.env` file in the `Server` directory with the following variables:

```env
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net

# Clerk Authentication
CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key
CLERK_SECRET_KEY=sk_test_your_clerk_secret_key
CLERK_WEBHOOK_SECRET=whsec_your_webhook_secret

# Stripe Payment Integration
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_stripe_webhook_secret

# Cloudinary (Image Storage)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# SMTP (Email Service)
SENDER_EMAIL=your_sender_email@gmail.com
SMTP_USER=your_smtp_user@smtp-brevo.com
SMTP_PASS=your_smtp_password
```

**How to get these credentials:**

1. **MongoDB URI**: Sign up at [MongoDB Atlas](https://www.mongodb.com/atlas), create a cluster, and get your connection string
2. **Clerk Keys**: Sign up at [Clerk](https://clerk.com), create an application, and get keys from Dashboard
3. **Stripe Keys**: Sign up at [Stripe](https://stripe.com), go to Developers > API keys to get your secret key, and set up webhooks in Developers > Webhooks to get the webhook secret
4. **Cloudinary**: Sign up at [Cloudinary](https://cloudinary.com), get API credentials from Dashboard
5. **SMTP**: Sign up at [Brevo (Sendinblue)](https://www.brevo.com) or any SMTP service

#### Client Environment Variables

Create a `.env` file in the `Client` directory with the following variables:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key
VITE_BACKEND_URL=http://localhost:3000
VITE_CURRENCY=$
```

**Note:** The `VITE_CLERK_PUBLISHABLE_KEY` should match the one used in the server.

### Stripe Local Testing (Optional)

To test Stripe payments locally during development:

1. **Install Stripe CLI**:
   ```bash
   # On Windows (using PowerShell)
   scoop bucket add stripe
   scoop install stripe

   # Or download from https://stripe.com/docs/stripe-cli
   ```

2. **Login to Stripe**:
   ```bash
   stripe login
   ```

3. **Forward webhooks to your local server**:
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   ```

4. **Copy the webhook secret** from the CLI output and add it to your `.env` as `STRIPE_WEBHOOK_SECRET`

5. **Test payments** using Stripe test cards:
   - Card number: `4242 4242 4242 4242`
   - Expiry: Any future date
   - CVC: Any 3 digits
   - ZIP: Any 5 digits

### Step 5: Run the Application

#### Start the Server

In the `Server` directory:

```bash
npm run server
```

This will start the Express server on port 3000 (or the port specified in `.env`).

#### Start the Client

In a new terminal, navigate to the `Client` directory:

```bash
npm run dev
```

This will start the Vite dev server (typically on port 5173).

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
Hotel-management-by-raghavc04/
├── Client/                          # Frontend React Application
│   ├── public/                      # Static assets
│   ├── src/
│   │   ├── components/              # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── HotelCard.jsx
│   │   │   ├── HotelReg.jsx
│   │   │   └── ...
│   │   ├── pages/                   # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── AllRooms.jsx
│   │   │   ├── RoomDetails.jsx
│   │   │   ├── MyBookings.jsx
│   │   │   └── hotelOwner/         # Hotel owner specific pages
│   │   │       ├── Dashboard.jsx
│   │   │       ├── AddRoom.jsx
│   │   │       └── ListRoom.jsx
│   │   ├── context/                # React context
│   │   ├── App.jsx                 # Main app component
│   │   └── main.jsx                # Entry point
│   ├── .env                        # Client environment variables
│   ├── package.json
│   └── vite.config.js
│
├── Server/                          # Backend Express Application
│   ├── config/                     # Configuration files
│   │   ├── db.js                   # MongoDB connection
│   │   ├── cloudinary.js           # Cloudinary config
│   │   └── nodemailer.js           # Email config
│   ├── controllers/                # Route controllers
│   │   ├── clerkWebhooks.js        # Clerk webhook handler
│   │   └── stripeWebhooks.js       # Stripe webhook handler
│   ├── middleware/                 # Custom middleware
│   ├── models/                     # Mongoose models
│   │   ├── User.js
│   │   ├── Hotel.js
│   │   ├── Room.js
│   │   └── Booking.js
│   ├── routes/                     # API routes
│   │   ├── userRoutes.js
│   │   ├── hotelRoutes.js
│   │   ├── roomRoutes.js
│   │   └── bookingRoutes.js
│   ├── .env                        # Server environment variables
│   ├── server.js                   # Entry point
│   └── package.json
│
└── README.md
```

## 🗄️ Database Models

### User
- `_id`: String (Clerk user ID)
- `username`: String
- `email`: String
- `image`: String (profile picture)
- `role`: String ("user" or "hotelOwner")
- `recentSearchedCities`: Array of strings
- `timestamps`: createdAt, updatedAt

### Hotel
- `name`: String
- `address`: String
- `contact`: String
- `owner`: String (ref: User)
- `city`: String
- `timestamps`: createdAt, updatedAt

### Room
- `hotel`: ObjectId (ref: Hotel)
- `roomType`: String
- `pricePerNight`: Number
- `amenities`: Array of strings
- `images`: Array of strings (Cloudinary URLs)
- `isAvailable`: Boolean
- `timestamps`: createdAt, updatedAt

### Booking
- `user`: String (ref: User)
- `room`: String (ref: Room)
- `hotel`: String (ref: Hotel)
- `checkInDate`: Date
- `checkOutDate`: Date
- `totalPrice`: Number
- `guests`: Number
- `status`: String ("pending", "confirmed", "cancelled")
- `paymentMethod`: String
- `isPaid`: Boolean
- `timestamps`: createdAt, updatedAt

## 🔧 API Endpoints

### User Routes (`/api/user`)
- `POST /api/user/create` - Create user (called by Clerk webhook)
- `GET /api/user/:id` - Get user details
- `PUT /api/user/:id` - Update user details

### Hotel Routes (`/api/hotels`)
- `POST /api/hotels/create` - Create new hotel
- `GET /api/hotels` - Get all hotels
- `GET /api/hotels/owner/:id` - Get hotels by owner
- `GET /api/hotels/:id` - Get hotel by ID

### Room Routes (`/api/rooms`)
- `POST /api/rooms/create` - Create new room
- `GET /api/rooms` - Get all rooms
- `GET /api/rooms/hotel/:id` - Get rooms by hotel
- `GET /api/rooms/:id` - Get room by ID
- `PUT /api/rooms/:id` - Update room availability

### Booking Routes (`/api/bookings`)
- `POST /api/bookings/create` - Create new booking
- `GET /api/bookings/user/:id` - Get bookings by user
- `GET /api/bookings/:id` - Get booking by ID
- `PUT /api/bookings/:id` - Update booking status

### Clerk Webhook (`/api/clerk`)
- `POST /api/clerk/webhook` - Handle Clerk user events (created, updated, deleted)

### Stripe Webhook (`/api/stripe`)
- `POST /api/stripe/webhook` - Handle Stripe payment events (payment_intent.succeeded)

## 🎯 Usage

### For Regular Users
1. Sign up or log in using Clerk authentication
2. Browse available hotels and rooms
3. View room details, amenities, and pricing
4. Book rooms by selecting check-in/check-out dates
5. Choose payment method:
   - **Pay at Hotel**: Traditional payment at the hotel
   - **Stripe**: Secure online payment via Stripe (requires Stripe account setup)
6. View and manage your bookings in "My Bookings"

### For Hotel Owners
1. Sign up or log in
2. Register as a hotel owner (select role: hotelOwner)
3. Register your hotel with details (name, address, contact, city)
4. Add rooms to your hotel with:
   - Room type
   - Price per night
   - Amenities
   - Images (uploaded to Cloudinary)
5. Manage room availability
6. View dashboard with statistics

## 🚀 Deployment

### Frontend (Vercel)
The client is configured for Vercel deployment with `vercel.json` included.

### Backend (Vercel)
The server is also configured for Vercel deployment with `vercel.json` included.

To deploy:
1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## 📝 License

This project is open source and available under the ISC License.

## 👤 Author

Created by raghavc04

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

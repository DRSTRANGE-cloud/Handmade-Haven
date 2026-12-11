# 🎨 Handmade Haven

**A MERN e-commerce marketplace that connects local artisans with customers worldwide.**

<p align="center">
  <a href="https://handmade-haven-live.vercel.app/" target="_blank">
    <img src="https://img.shields.io/badge/🌐_Live_Demo-Visit_Website-b85c38?style=for-the-badge" alt="Live demo" />
  </a>
  <img src="https://img.shields.io/badge/Status-Live-success?style=for-the-badge" alt="Status: Live" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License: MIT" />
</p>

---

## Table of Contents

- [About](#about)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Recent Enhancements](#recent-enhancements)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Author](#author)
- [License](#license)

---

## About

Handmade Haven gives artisans a digital storefront for their handcrafted products, and gives customers a smooth way to discover, buy and track them.

- **Customers** browse products, pay online or on delivery, and follow their orders.
- **Sellers and admins** manage deliveries from the same platform.
- **An AI chat assistant** answers questions about orders, products, payments and shipping.

The frontend and backend are deployed independently, so each can be scaled and updated on its own.

**Live site:** https://handmade-haven-live.vercel.app/

<!-- Add 2-3 screenshots here (home page, product page, checkout). Recruiters scan visuals first.
![Home page](docs/screenshots/home.png) -->

---

## Key Features

| Area | What you get |
| --- | --- |
| 🛍️ **Shopping** | Product browsing, search and filters, categories, reviews and ratings, product gallery, shopping cart, checkout |
| 👤 **Accounts** | Registration and login (JWT), profile management, saved shipping addresses, order history |
| 💳 **Payments** | PayPal, Cash on Delivery (COD), payment status tracking |
| 📦 **Orders** | Order tracking with a delivery progress UI, admin delivery approval, seller delivery management |
| 🤖 **AI assistant** | Tracks orders, answers product questions, recommends products, explains payment methods and shipping, guides users around the site |
| 📬 **Contact** | Contact form that sends email to the administrator through the backend |
| 📱 **Responsive** | Works on mobile, tablet, laptop and desktop |

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React.js, Redux, React Router, React Bootstrap, Styled Components, Axios |
| **Backend** | Node.js, Express.js, JWT, Nodemailer, Multer |
| **Database** | MongoDB Atlas, Mongoose |
| **Payments** | PayPal API |
| **Deployment** | Vercel (frontend), Render (backend), MongoDB Atlas (database) |

---

## Architecture

```text
                 User
                  │
                  ▼
        React Frontend (Vercel)
                  │
          Axios API requests
                  │
                  ▼
      Express.js Backend (Render)
                  │
      ┌───────────┼───────────┐
      ▼           ▼           ▼
   MongoDB     PayPal API   Chat services
    Atlas
```

---

## Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB Atlas connection string
- A PayPal client ID
- A Gmail account with an [app password](https://support.google.com/accounts/answer/185833) for the contact form

### 1. Clone the repository

```bash
git clone https://github.com/DRSTRANGE-cloud/Handmade-Haven.git
cd Handmade-Haven
```

### 2. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` folder:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PAYPAL_CLIENT_ID=your_paypal_client_id
CHAT_API_KEY=your_chat_api_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_google_app_password
```

> **Never commit `.env` to Git.** It contains secrets. Make sure it is listed in `.gitignore`.

| Variable | Purpose |
| --- | --- |
| `NODE_ENV` | Runtime mode (`development` or `production`) |
| `PORT` | Port the backend listens on |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret used to sign login tokens |
| `PAYPAL_CLIENT_ID` | PayPal credentials for online payments |
| `CHAT_API_KEY` | Key for the AI chat assistant |
| `EMAIL_USER` / `EMAIL_PASS` | Account used by Nodemailer to send contact-form emails |

### 4. Run the app

Open two terminals.

```bash
# Terminal 1: backend
cd backend
npm run dev
```

```bash
# Terminal 2: frontend
cd frontend
npm start
```

Then open **http://localhost:3000**.

---

## Project Structure

```text
Handmade-Haven
├── backend
│   ├── config         # Database and app configuration
│   ├── controllers    # Request handling logic
│   ├── middleware     # Auth and error handling
│   ├── models         # Mongoose schemas
│   ├── routes         # API routes
│   └── server.js      # Backend entry point
│
├── frontend
│   ├── actions        # Redux actions
│   ├── components     # Reusable UI components
│   ├── reducers       # Redux reducers
│   ├── screens        # Page-level views
│   ├── styles         # Styling
│   └── App.js         # Frontend entry point
│
└── README.md
```

---

## Recent Enhancements

- AI chatbot integration
- Cash on Delivery payment option and a redesigned payment selection screen
- Delivery tracking interface
- Responsive mobile navigation
- Contact form connected to the backend
- Fixed image handling on Linux hosts
- Deployment tuning for Render and Vercel
- Smoother checkout and general UI/UX refinements

---

## Roadmap

- [ ] AI product recommendation engine
- [ ] Razorpay integration
- [ ] Wishlist
- [ ] Analytics dashboards for sellers and admins
- [ ] Push notifications
- [ ] Progressive Web App (PWA) support
- [ ] Multi-language support

---

## Contributing

Contributions, feature requests and bug reports are welcome.

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes
4. Push the branch
5. Open a Pull Request

---

## Author

**Deepak Yadav**: Software Engineering student, MERN stack developer and AI enthusiast.

I build full-stack applications that pair intuitive user experiences with solid backend architecture.

GitHub: [@DRSTRANGE-cloud](https://github.com/DRSTRANGE-cloud)

If you found this project useful, consider giving it a ⭐. It helps others discover it.

---

## License

Released under the [MIT License](LICENSE).

# Quick Start Guide - Hotel Management System Frontend

## ⚡ Quick Setup (2 minutes)

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

The app will open at `http://localhost:3000` automatically.

## 🎯 Demo Credentials

You can use any credentials to test the app:
- **Email**: any email (e.g., user@example.com)
- **Password**: any password (minimum 6 characters)

## 🗺️ Navigation Guide

### 1. Landing Page (`http://localhost:3000/`)
- See featured services
- View popular hotels
- Links to login/signup

### 2. Create Account (`/signup`)
- Fill in Name, Email, Phone, Password
- Agree to terms
- Click Sign Up

### 3. Dashboard (`/dashboard`) - Main Interface
All features are here with tabs:

#### Hotels Tab 🏨
- Enter destination
- Select check-in/check-out dates
- Click Search Hotels
- View results and book

#### Rooms Tab 🛏️
- Use slider to filter by price
- Select room type
- Choose number of guests
- View available rooms

#### Food Tab 🍽️
- Browse food categories
- Click "Add" to add items to cart
- View cart on the right side
- Click "Place Order"

#### Drinks Tab 🥤
- Browse drink categories
- Add beverages to cart
- View combined order total
- Checkout when ready

### 4. Logout
- Click on your name in navbar
- Click "Logout" button

## 🎨 Color Theme

- **Brown & White Design**
- Primary: Warm Brown (#8B6F47)
- Clean, Professional Appearance

## 📱 Mobile Responsive

- Fully responsive design
- Works on all devices
- Touch-friendly buttons
- Mobile-optimized navigation

## 🔑 Key Features

✅ User Authentication (Login/Signup)
✅ Hotel Booking System
✅ Room Reservations
✅ Food Ordering
✅ Cold Drink Ordering
✅ Shopping Cart
✅ Responsive Design
✅ Brown & White Theme

## 🛠️ Common Issues

### Port 3000 Already in Use
```bash
npm start -- --port 3001
```

### Dependencies Not Installed
```bash
rm -rf node_modules
npm install
```

### Cache Issues
Clear browser cache or use Ctrl+Shift+Delete

## 📁 Important Files

- `src/pages/Dashboard.js` - All dashboard features
- `src/styles/dashboard.css` - Dashboard styling
- `src/App.js` - Routing configuration
- `src/pages/Landing.js` - Home page

## 🚀 Production Build

```bash
npm run build
```

Creates optimized production build in `build/` folder

## 📊 Test Data Included

### Sample Hotels (4)
- Grand Plaza Hotel - $150/night
- Beach Paradise Resort - $120/night
- Mountain Peak Lodge - $180/night
- Downtown City Center - $130/night

### Sample Rooms (4)
- Single ($80), Double ($120), Twin ($115), Deluxe ($160)

### Sample Foods (6)
- Grilled Salmon, Caesar Salad, Beef Steak, Pizza, Pasta, Spring Rolls

### Sample Drinks (6)
- Orange Juice, Cola, Iced Tea, Mango Smoothie, Lemonade, Water

## 🎓 Learning Resources

- React: https://react.dev
- React Router: https://reactrouter.com
- CSS Grid: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout

## 📞 Support

For issues:
1. Check the CHANGELOG.md for updates
2. Review README.md for features
3. Check browser console for errors (F12)
4. Clear cache and restart

## ✨ Tips

- Use Tab key to navigate forms
- Click hotel image emoji for fun!
- Try different filters in each section
- Test responsive design - resize browser
- Check mobile view with DevTools

---

**Ready to Start?**
Run: `npm start`
Then visit: `http://localhost:3000`

Enjoy exploring the Hotel Management System! 🏨✨

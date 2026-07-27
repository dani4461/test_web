# Hotel Management System - Frontend

A modern, responsive React-based hotel management system frontend with integrated hotel booking, room reservation, food ordering, and cold drink ordering using a sophisticated brown and white color scheme.

## Features

### 🏨 Core Features
- **User Authentication**: Login and Signup pages with form validation
- **Landing Page**: Attractive homepage showcasing services and popular hotels
- **Unified Dashboard**: All-in-one interface after login with tab-based navigation
  - **Hotel Booking**: Browse and book hotels with search filters
  - **Room Booking**: View and reserve different room types with amenities
  - **Food Ordering**: Order food with cart management and checkout
  - **Cold Drinks**: Order refreshing beverages with size options

### 🎨 Design Highlights
- **Brown & White Color Scheme**: Professional, warm, and elegant design
  - Primary Brown: #8B6F47
  - Secondary Brown: #5D4E37
  - Accent: #D4A574
  - Clean white backgrounds: #F5F1E8
- Modern, responsive UI using CSS Grid and Flexbox
- Smooth animations and transitions
- Mobile-optimized interface
- Tab-based navigation for easy switching between services
- Integrated shopping cart for food and drinks

### 🛡️ Security & Features
- Protected routes (login required for dashboard)
- Form validation on login/signup
- Local storage for user session management
- Clean component architecture
- Unified ordering system for food and drinks

## Project Structure

```
frontend/
├── public/
│   └── index.html           # HTML template
├── src/
│   ├── components/
│   │   ├── Navbar.js       # Navigation bar with responsive menu
│   │   └── Footer.js       # Footer component
│   ├── pages/
│   │   ├── Landing.js      # Home page
│   │   ├── Login.js        # Login page
│   │   ├── Signup.js       # Signup/Registration page
│   │   ├── Dashboard.js    # Main dashboard with all features
│   │   ├── HotelBooking.js # Original hotel booking (legacy)
│   │   ├── RoomBooking.js  # Original room booking (legacy)
│   │   └── FoodOrdering.js # Original food ordering (legacy)
│   ├── styles/
│   │   ├── index.css       # Global styles (brown & white theme)
│   │   ├── App.css         # App-level styles
│   │   ├── components.css  # Component styles
│   │   ├── pages.css       # Page-specific styles
│   │   └── dashboard.css   # Dashboard tab styles
│   ├── App.js              # Main app component with routing
│   └── index.js            # Entry point
└── package.json            # Dependencies and scripts
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Navigate to the frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   - The app will automatically open at `http://localhost:3000`

## Usage

### Navigation Flow

1. **Landing Page** (`/`)
   - Browse featured hotels
   - See service overview
   - Quick links to Login/Signup

2. **Signup** (`/signup`)
   - Create new account
   - Fill in personal details
   - Password validation

3. **Login** (`/login`)
   - Sign in with email and password
   - Remember me option
   - Social login buttons (UI only)

4. **Dashboard** (`/dashboard`) - *Protected*
   - Tab-based navigation with 4 sections:
     - **Hotels Tab**: Search and book hotels
     - **Rooms Tab**: Filter and reserve rooms
     - **Food Tab**: Browse and order food with cart
     - **Drinks Tab**: Order cold beverages with integrated cart

## Dashboard Features

### Hotel Booking Tab
- Search hotels by destination and dates
- Filter by guest count and rooms
- View hotel details and amenities
- Real-time rating display
- One-click booking with confirmation modal

### Room Booking Tab
- Filter rooms by type and price range
- View room details and amenities
- Sort by guest capacity
- Room size information
- Instant availability display

### Food Ordering Tab
- Browse food items by categories
- Filter food by type (main, salad, pizza, pasta, appetizers)
- Add to shopping cart with quantity control
- Real-time total calculation
- Estimated preparation time display

### Cold Drinks Tab
- Browse various cold beverages
- Filter by drink type (juice, soda, tea, water)
- View sizes and serving information
- Integrated shopping cart system
- Combined checkout experience

## Color Scheme

- **Primary Brown**: #8B6F47
- **Dark Brown**: #5D4E37
- **Secondary Accent**: #D4A574
- **Light Beige**: #F5F1E8
- **Text Color**: #3E3E3E

## Components

### Navbar
- Responsive navigation with mobile menu toggle
- User greeting and logout option
- Links to all available pages
- Brown and white gradient design

### Footer
- Company information
- Quick links
- Social media links
- Contact information

### Dashboard Tabs
- Interactive tab navigation
- Active state highlighting
- Smooth content transitions
- Cart icon with item counter

## Technologies Used

- **React** - UI Framework
- **React Router** - Client-side routing
- **CSS3** - Styling with Grid and Flexbox
- **Font Awesome** - Icons
- **HTML5** - Structure

## Features in Detail

### Authentication
- Form validation with error messages
- Email format checking
- Password confirmation
- Terms and conditions acceptance

### Booking System
- Date pickers for check-in/check-out
- Guest and room count selectors
- Real-time availability display
- Booking confirmation modals

### Ordering System
- Multiple food and drink categories
- Shopping cart with quantity control
- Price calculations
- Order summary before checkout
- Separate tracking for food and drinks

## Customization

### Colors
Edit the CSS variables in `src/styles/index.css`:
```css
:root {
  --primary-color: #8B6F47;
  --secondary-color: #D4A574;
  --dark-color: #5D4E37;
  --light-color: #F5F1E8;
}
```

### Adding Hotels/Rooms/Food/Drinks
Edit the Dashboard.js file and update the respective data arrays.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance

- Optimized component rendering
- Efficient CSS with Grid and Flexbox
- Minimal re-renders
- Responsive images with emojis
- Smooth animations without performance impact
- Tab-based navigation for reduced initial load

## Future Enhancements

- Backend API integration
- Real user authentication
- Payment gateway integration
- Reviews and ratings
- User profile management
- Booking history
- Push notifications
- Real-time availability updates
- Multi-language support
- Dark mode toggle

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please create an issue in the repository.

---

**Version**: 2.0.0  
**Color Scheme**: Brown & White  
**Last Updated**: 2026  
**Author**: Your Name

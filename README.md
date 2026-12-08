# FindMe – Rent or Buy Your Perfect Home

A responsive real-estate website built with **plain HTML, CSS and JavaScript** (no frameworks). Visitors can browse new houses and apartments for sale and rooms or flats for rent across Nepal, filter and search listings, and create an account to save favorites and view owner contact details.

> **Note:** All listings, prices, owner names and phone numbers are sample data created for demonstration purposes.

---

## Table of Contents
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How It Works](#how-it-works)
- [Customizing the Project](#customizing-the-project)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)

---

## Features

**For all visitors**
- Home page with a hero search box, category tiles, featured listings and live statistics
- 14 sample properties: houses and apartments for sale, apartments and rooms for rent
- Real locations across Nepal: Kathmandu, Lalitpur, Bhaktapur, Pokhara, Chitwan, Butwal and Dharan
- Listings page with filters for Buy / Rent, property type, city and keyword search, plus sorting by price or newest
- Property detail page with photo, key facts, description, features and similar properties
- Prices shown in Nepali style (Crore / Lakh for sales, NPR per month for rentals)
- Fully responsive layout with a mobile hamburger menu
- Friendly fallback image if a property photo is missing

**For logged-in users**
- Navbar changes to show your avatar, a **Saved** link and **Log out**
- Owner's phone number and enquiry link are visible (hidden from logged-out visitors)
- Save or unsave properties with the heart button
- Personal **Saved homes** page
- Personalized welcome message on the home page

**Login and registration**
- Modern split-screen design with a branded panel
- Form validation with clear error messages (email format, Nepali mobile number, password length, password match)
- Show / hide password toggle
- Redirects back to the page you were on after logging in

---

## Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Page structure and semantic markup |
| **CSS3** | Styling with custom properties (variables), Flexbox, Grid, animations and media queries |
| **JavaScript (ES6+)** | Rendering listings, filtering, authentication logic, favorites and navigation |
| **localStorage** | Storing demo accounts, login session and saved properties in the browser |
| **Google Fonts** | Inter (body text) and Poppins (headings) |

---

## Project Structure

```
findme/
├── index.html          # Home page
├── listings.html       # All properties with search and filters
├── property.html       # Single property details (property.html?id=1)
├── saved.html          # Saved homes (logged-in users only)
├── login.html          # Login page
├── register.html       # Sign-up page
├── README.md
├── css/
│   └── style.css       # All styles and responsive rules
├── js/
│   ├── data.js         # Sample property listings
│   ├── main.js         # Shared logic: auth, navbar, footer, favorites, property cards
│   └── auth-forms.js   # Login and register validation
└── images/
    ├── logo.png        # FindMe logo
    ├── house-*.jpg     # House photos
    ├── apt-*.jpg       # Apartment photos
    └── room-*.jpg      # Room photos
```

---

## Getting Started

### Requirements
- A modern web browser (Chrome, Edge, Firefox or Safari)
- [Visual Studio Code](https://code.visualstudio.com/) with the **Live Server** extension (recommended)
- An internet connection is only needed to load the Google Fonts. The site still works without it using fallback fonts.

### Option 1: Run with VS Code Live Server (recommended)
1. Open the `findme` folder in VS Code (**File → Open Folder**).
2. Install the **Live Server** extension if you don't have it (Extensions panel → search "Live Server").
3. Right-click `index.html` and choose **Open with Live Server**.
4. The site opens in your browser, usually at `http://127.0.0.1:5500`.

### Option 2: Open the file directly
Double-click `index.html` to open it in your browser. No installation or build step is needed.

### Option 3: Run with Python
If you have Python installed, run this inside the `findme` folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

---

## How It Works

### Authentication (demo)
Accounts are stored in the browser's `localStorage` under the keys `findme_users` and `findme_session`. This keeps the project simple and backend-free:

1. **Sign up** at `register.html`. Your account is created and you are logged in automatically.
2. **Log out** from the navbar.
3. **Log in** again at `login.html` with the same email and password.

### Favorites
Saved properties are stored per user in `localStorage` (`findme_favs_<email>`), so each account has its own saved list.

### Listings
All properties live in the `LISTINGS` array in `js/data.js`. Pages read this array and render cards dynamically, so adding a property only requires adding one object.

---

## Customizing the Project

**Add or edit a property** in `js/data.js`:

```js
{
  id: 15,
  type: 'sale',              // 'sale' or 'rent'
  category: 'house',         // 'house', 'apartment' or 'room'
  title: 'Your property title',
  location: 'Area name',
  city: 'City',
  price: 15000000,           // number in NPR (monthly rent for 'rent')
  beds: 3, baths: 2,
  area: 1800, areaUnit: 'sq ft',
  image: 'your-photo.jpg',   // file placed in the /images folder
  description: 'Short description of the property.',
  features: ['Parking', 'Garden'],
  owner: 'Owner Name',
  phone: '+977 98XXXXXXXX'
}
```

**Change a photo:** save the new image in `images/` using the same file name, or update the `image` value in `data.js`.

**Change brand colors:** edit the CSS variables at the top of `css/style.css` (`--navy`, `--orange`, and so on).

---

## Known Limitations
- There is no backend or database. Accounts and saved homes exist only in the browser where they were created.
- Passwords are stored as plain text in `localStorage`. This is acceptable for a demo only and **must not** be used for a real website.
- "Forgot password" is a placeholder and does not send emails.
- Property data is static and fictional.

---

## Future Improvements
- Connect to a real backend (Node.js/Express and a database) with secure password hashing
- "Post your property" form for owners
- Multiple photos per property with a gallery
- Map view of listings
- Price range and bedroom filters
- Compare properties side by side

---

## Author
Created by **[Alin Pradhan]** as a web development project.

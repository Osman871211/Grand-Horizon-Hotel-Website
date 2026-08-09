# Grand Horizon Hotel Website

A modern hotel landing site built with static HTML, CSS, and JavaScript. This project presents a demo hotel website with responsive pages, interactive UI elements, and custom styling.

## Project Summary

This website showcases a luxury hotel concept named **Grand Horizon Hotel**. It includes multiple pages, a responsive layout, and user interface features such as:

- Home page with hero slider and featured sections
- About page with hotel story and mission
- Rooms page with room filtering by category
- Gallery page with clickable images and lightbox navigation
- Services page describing amenities
- Contact page with inquiry form and newsletter subscription
- Login page with demo validation
- Dark mode toggle and mobile navigation

## Folder Structure

- `index.html` — Home page
- `about.html` — About page
- `rooms.html` — Rooms and filters page
- `gallery.html` — Image gallery page with lightbox
- `services.html` — Services and amenities page
- `contact.html` — Contact page with map and forms
- `login.html` — Demo login page
- `css/style.css` — Main stylesheet
- `css/responsive.css` — Responsive layout adjustments
- `js/script.js` — Main interactive behavior
- `js/slider.js` — Hero slider / carousel logic
- `assets/` — Logo and favicon assets
- `images/` — Project image assets or placeholders

## Key Features

- Responsive navigation with mobile hamburger menu
- Sticky navbar effect on scroll
- Hero image slider with next/previous buttons and dots
- Dark mode support using `localStorage`
- Smooth scrolling for anchor navigation
- Room category filtering on `rooms.html`
- Contact form validation and demo success messages
- Newsletter subscription input validation
- Login form validation with password visibility toggle
- Gallery lightbox with arrow-key navigation
- Scroll-to-top button
- Page loader animation on initial load

## How to Use

1. Open the `Hotel-Website` folder.
2. Open `index.html` in a web browser.
3. Navigate to other pages using the site menu.

> No build tools are required. This is a static website and can run directly from the file system.

## Interactive Behavior

### `js/script.js`

- `initNavbar()` — adds `scrolled` class while scrolling.
- `initMobileMenu()` — toggles mobile menu and closes on outside click.
- `initDarkMode()` — toggles dark mode and saves the setting in `localStorage`.
- `initScrollTop()` — shows a button after scrolling down.
- `initSmoothScroll()` — smooth scrolls anchor links.
- `initActiveNav()` — sets the active navigation item based on current page.
- `initFAQ()` — toggles FAQ accordion items (if present).
- `initContactForm()`, `initNewsletterForm()`, `initLoginForm()` — validate forms and display messages.
- `initLightbox()` — enables gallery image modal navigation.
- `initRoomFilters()` — toggles room cards by category filter.

### `js/slider.js`

- `initHeroSlider()` — sets up the homepage hero carousel with auto-advance, dots, and arrow controls.
- Automatically rotates slides every 5 seconds.
- Pauses on hover and resumes when leaving.

## Customization

### Change branding

- Replace `assets/logo.svg` and `assets/favicon.svg` with your own assets.
- Update title and meta descriptions in each HTML page.

### Change page content

- Edit HTML sections in the page files under `Hotel-Website/`.
- Replace image URLs with local or external image sources.

### Adjust style

- Modify variables and layout styles in `css/style.css`.
- Use `css/responsive.css` for mobile responsiveness.

## Notes

- Contact and login forms are demo-only and do not submit data to a server.
- The site uses online font and icon resources from Google Fonts and Font Awesome.
- For production use, consider optimizing images, adding server-side handling, and improving accessibility.

## Browser Support

This project is compatible with modern browsers that support HTML5, CSS variables, and standard JavaScript.

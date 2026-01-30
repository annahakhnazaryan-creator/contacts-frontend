# Contacts Manager Frontend

A clean, modern frontend for managing contacts built with vanilla JavaScript, HTML, and CSS.

## Features

- User registration and login
- Create new contacts
- View list of all contacts
- Edit existing contacts
- Delete contacts
- Search/filter contacts
- Responsive design
- Clean, modern UI

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables and Flexbox/Grid
- **JavaScript (ES6+)** - Vanilla JS with modules pattern
- **Fetch API** - For HTTP requests

## Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- [Contacts API Backend](https://github.com/YOUR_USERNAME/contacts-api-backend) running on `http://localhost:5000`

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/contacts-frontend.git
   cd contacts-frontend
   ```

2. **Configure API URL** (if needed)
   
   If your backend runs on a different URL, update the `API_URL` in `js/config.js`:
   ```javascript
   const CONFIG = {
     API_URL: 'http://localhost:5000/api',  // Change this if needed
     TOKEN_KEY: 'contacts_auth_token',
     USER_KEY: 'contacts_user'
   };
   ```

3. **Serve the files**

   You can use any static file server. Here are some options:

   **Option 1: Using Python (built-in)**
   ```bash
   # Python 3
   python -m http.server 3000

   # Python 2
   python -m SimpleHTTPServer 3000
   ```

   **Option 2: Using Node.js with http-server**
   ```bash
   # Install globally
   npm install -g http-server

   # Run
   http-server -p 3000
   ```

   **Option 3: Using VS Code Live Server extension**
   - Install the "Live Server" extension in VS Code
   - Right-click on `index.html` and select "Open with Live Server"

   **Option 4: Open directly in browser**
   - Simply open `index.html` in your browser
   - Note: Some features may not work due to CORS restrictions when using `file://` protocol

4. **Access the application**
   
   Open your browser and navigate to `http://localhost:3000`

## Usage

### Registration
1. Click on the "Register" tab
2. Fill in your name, email, and password (min 6 characters)
3. Click "Register" to create your account
4. You'll be automatically logged in after registration

### Login
1. Enter your email and password
2. Click "Login"
3. Your session will be preserved until you log out

### Managing Contacts

**Add a Contact:**
1. Fill in the contact form on the left side
2. Only "Name" is required; other fields are optional
3. Click "Add Contact"

**Edit a Contact:**
1. Click the "Edit" button on any contact card
2. The form will populate with the contact's information
3. Make your changes
4. Click "Update Contact"
5. Click "Cancel" to discard changes

**Delete a Contact:**
1. Click the "Delete" button on any contact card
2. Confirm the deletion in the modal

**Search Contacts:**
1. Type in the search box
2. Contacts will be filtered in real-time
3. Search works across name, email, phone, address, and notes

## Project Structure

```
contacts-frontend/
├── css/
│   └── styles.css      # All styles
├── js/
│   ├── config.js       # Configuration (API URL, etc.)
│   ├── api.js          # API service module
│   └── app.js          # Main application logic
├── index.html          # Main HTML file
└── README.md
```

## File Descriptions

### `index.html`
The main HTML file containing:
- Authentication forms (login/register)
- Contact management form
- Contacts list display
- Delete confirmation modal

### `css/styles.css`
All styles including:
- CSS custom properties (variables) for theming
- Responsive grid layout
- Component styles (cards, buttons, forms, modals)
- Mobile-responsive breakpoints

### `js/config.js`
Configuration constants including API URL and local storage keys.

### `js/api.js`
API service module handling:
- Token management (localStorage)
- HTTP requests with authentication
- Auth endpoints (register, login, logout)
- Contacts CRUD endpoints

### `js/app.js`
Main application module containing:
- DOM element references
- Event listeners
- UI state management
- Contact rendering
- Form handling
- Search functionality

## Browser Support

The application uses modern JavaScript features and CSS properties. It's tested and works in:

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Customization

### Theming
You can customize the look and feel by modifying CSS variables in `styles.css`:

```css
:root {
  --primary-color: #4f46e5;      /* Main accent color */
  --primary-hover: #4338ca;       /* Hover state */
  --background-color: #f3f4f6;    /* Page background */
  --card-background: #ffffff;     /* Card backgrounds */
  --text-primary: #1f2937;        /* Main text color */
  --text-secondary: #6b7280;      /* Secondary text */
  /* ... more variables */
}
```

### API Configuration
Update `js/config.js` to point to your backend:

```javascript
const CONFIG = {
  API_URL: 'https://your-api-domain.com/api',
  TOKEN_KEY: 'contacts_auth_token',
  USER_KEY: 'contacts_user'
};
```

## Security Notes

- Passwords are never stored in plain text (handled by backend)
- JWT tokens are stored in localStorage
- All contact operations require authentication
- XSS protection via HTML escaping in rendered content

## License

This project is licensed under the MIT License.

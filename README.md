# 💰 Expense Tracker

A simple, beginner-friendly expense tracking web application built with vanilla JavaScript, HTML, and CSS.

## 📋 Description

Expense Tracker is a lightweight web application that allows you to manage your daily expenses. Add expenses with a title and amount, view them in an organized list, delete unwanted entries, and see your total spending. All your expenses are automatically saved to your browser's storage, so they persist even after you close the page.

## ✨ Features

### Must Have (Implemented)
- ✅ **Add Expense** - Create new expenses with a title and amount
- ✅ **Display Expenses** - View all expenses in a clean, organized list
- ✅ **Delete Expense** - Remove individual expenses from your list
- ✅ **Display Total** - Automatically calculate and display the sum of all expenses

### Should Have (Implemented)
- ✅ **Local Storage Persistence** - Expenses are automatically saved to your browser
- ✅ **Restore After Reload** - Your expenses persist even after closing and reopening the page

### Could Have (Implemented)
- ✅ **Responsive Design** - Works well on mobile, tablet, and desktop devices
- ✅ **Modern UI** - Clean, professional interface with smooth interactions

## 🛠️ Technologies

- **Frontend:** Vanilla JavaScript (ES6+)
- **Build Tool:** Vite
- **Markup:** HTML5
- **Styling:** CSS3
- **Storage:** Browser LocalStorage API
- **No Frameworks:** Pure JavaScript, no React, Vue, Angular, or other frameworks

## 📦 Project Structure

```
expense-tracker/
├── index.html              # Main HTML file
├── src/
│   ├── main.js            # Application logic and functionality
│   └── styles.css         # Application styling
├── documents/
│   ├── instructions_agent.txt    # Agent configuration and instructions
│   ├── conversation.txt          # Development process documentation
│   └── README.md          # This file
├── package.json           # Project dependencies
├── vite.config.js         # Vite configuration
└── .gitignore             # Git ignore file
```

## 🚀 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/abdshaar/expense-tracker.git
   cd expense-tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## 🏃 Running the Application

### Development Mode
Start the development server with hot reload:
```bash
npm run dev
```

The application will automatically open in your browser at `http://localhost:3000`

### Production Build
Build the application for production:
```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

### Preview Production Build
Preview the production build locally:
```bash
npm run preview
```

## 📖 How to Use

1. **Add an Expense:**
   - Enter the expense title (e.g., "Groceries")
   - Enter the amount (e.g., "45.50")
   - Click "Add Expense"

2. **View Your Expenses:**
   - All expenses appear in the list below
   - The total amount is displayed prominently

3. **Delete an Expense:**
   - Click the "Delete" button next to any expense
   - Confirm the deletion in the popup

4. **Data Persistence:**
   - Your expenses are automatically saved to your browser
   - Close and reopen the page - your expenses remain!

## 💡 Key Features Explained

### Local Storage
The application uses the browser's LocalStorage API to automatically save all expenses. This means:
- Your data is stored locally on your device
- No server connection needed
- Data persists across browser sessions
- Clear browser data to reset expenses

### Form Validation
- Title and amount are required
- Amount must be a positive number
- Empty or invalid submissions are prevented

### Responsive Design
The application is fully responsive and works great on:
- 📱 Mobile phones (320px and up)
- 📱 Tablets (768px and up)
- 🖥️ Desktop computers

## 🎨 Design Features

- **Clean Interface** - Minimalist design focusing on usability
- **Smooth Interactions** - Hover effects and transitions for better UX
- **Modern Colors** - Professional color scheme with good contrast
- **Accessible** - Semantic HTML and keyboard-friendly navigation
- **Visual Hierarchy** - Important information is prominent

## 📝 Code Organization

The JavaScript code is organized into logical sections:

- **State Management** - `expenses` array holds all expense data
- **DOM Elements** - References to HTML elements
- **Initialization** - `initializeApp()` sets up the application
- **Expense Management** - Functions for adding, deleting, and calculating
- **UI Rendering** - Functions for updating the display
- **LocalStorage** - Functions for saving and loading data

Each function has clear comments explaining its purpose and parameters.

## 🔧 Development

### Code Style
- Meaningful variable and function names
- Clear, helpful comments
- Follows ES6+ best practices
- Single Responsibility Principle for functions

### Adding Features
To add new features:
1. Implement the feature in `main.js`
2. Update `styles.css` if needed
3. Test thoroughly in the browser
4. Commit with a meaningful message
5. Update this README

## 📊 Browser Compatibility

Works on all modern browsers that support:
- ES6 JavaScript
- LocalStorage API
- CSS Grid and Flexbox
- Fetch API (if extending with backend)

## 🤝 Contributing

This is an academic project. Contributions are welcome! Please:
1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## ✍️ Author

Created as an academic expense tracking application using AI-assisted development.

## 🎓 Learning Outcomes

This project demonstrates:
- DOM manipulation with vanilla JavaScript
- Event handling and form submission
- LocalStorage API usage
- CSS layout and styling (Flexbox/Grid)
- Responsive design principles
- Semantic HTML structure
- Clean code practices

## 🐛 Troubleshooting

**Expenses not saving?**
- Check browser's localStorage is enabled
- Look for any browser console errors (F12)

**Application not loading?**
- Ensure you've run `npm install`
- Check that `npm run dev` is running
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)

**Styling looks wrong?**
- Hard refresh the page (Ctrl+Shift+R or Cmd+Shift+R)
- Check that `src/styles.css` is properly linked

---

**Enjoy tracking your expenses!** 💰

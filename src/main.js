/**
 * Expense Tracker Application
 * Main JavaScript file for handling all expense tracker functionality
 */

// ============================================
// State Management
// ============================================

// Store all expenses in memory
let expenses = [];

// LocalStorage key
const STORAGE_KEY = 'expenses';

// ============================================
// DOM Elements
// ============================================

const expenseForm = document.getElementById('expenseForm');
const expenseTitleInput = document.getElementById('expenseTitle');
const expenseAmountInput = document.getElementById('expenseAmount');
const expensesList = document.getElementById('expensesList');
const totalAmountDisplay = document.getElementById('totalAmount');

// ============================================
// Initialize Application
// ============================================

/**
 * Initialize the expense tracker application
 * Loads saved expenses from localStorage and renders the UI
 */
function initializeApp() {
  loadExpensesFromStorage();
  renderExpenses();
  updateTotal();
  
  // Attach event listener to form submission
  expenseForm.addEventListener('submit', handleAddExpense);
}

// ============================================
// Expense Management Functions
// ============================================

/**
 * Add a new expense to the list
 * @param {Event} event - The form submission event
 */
function handleAddExpense(event) {
  event.preventDefault();
  
  // Get values from input fields
  const title = expenseTitleInput.value.trim();
  const amount = parseFloat(expenseAmountInput.value);
  
  // Validate inputs
  if (!title || amount <= 0) {
    alert('Please enter a valid title and amount');
    return;
  }
  
  // Create expense object
  const expense = {
    id: Date.now(), // Use timestamp as unique ID
    title: title,
    amount: amount,
    date: new Date().toLocaleDateString()
  };
  
  // Add expense to the array
  expenses.push(expense);
  
  // Save to localStorage
  saveExpensesToStorage();
  
  // Update UI
  renderExpenses();
  updateTotal();
  
  // Clear form inputs
  expenseTitleInput.value = '';
  expenseAmountInput.value = '';
  expenseTitleInput.focus();
}

/**
 * Delete an expense by ID
 * @param {number} id - The ID of the expense to delete
 */
function deleteExpense(id) {
  // Confirm deletion
  if (!confirm('Are you sure you want to delete this expense?')) {
    return;
  }
  
  // Remove expense from array
  expenses = expenses.filter(expense => expense.id !== id);
  
  // Save to localStorage
  saveExpensesToStorage();
  
  // Update UI
  renderExpenses();
  updateTotal();
}

/**
 * Calculate total of all expenses
 * @returns {number} The sum of all expenses
 */
function calculateTotal() {
  return expenses.reduce((total, expense) => total + expense.amount, 0);
}

// ============================================
// UI Rendering Functions
// ============================================

/**
 * Render all expenses in the DOM
 * Displays expenses as a list with delete buttons
 */
function renderExpenses() {
  // Clear the list
  expensesList.innerHTML = '';
  
  // Check if there are any expenses
  if (expenses.length === 0) {
    expensesList.innerHTML = '<p class="empty-message">No expenses yet. Add one to get started!</p>';
    return;
  }
  
  // Create expense items for each expense
  expenses.forEach(expense => {
    const expenseItem = createExpenseElement(expense);
    expensesList.appendChild(expenseItem);
  });
}

/**
 * Create a DOM element for an individual expense
 * @param {Object} expense - The expense object
 * @returns {HTMLElement} The expense item element
 */
function createExpenseElement(expense) {
  // Create container
  const item = document.createElement('div');
  item.className = 'expense-item';
  
  // Create info section
  const infoDiv = document.createElement('div');
  infoDiv.className = 'expense-info';
  
  const titleP = document.createElement('p');
  titleP.className = 'expense-title';
  titleP.textContent = expense.title;
  
  const amountP = document.createElement('p');
  amountP.className = 'expense-amount';
  amountP.textContent = `$${expense.amount.toFixed(2)}`;
  
  infoDiv.appendChild(titleP);
  infoDiv.appendChild(amountP);
  
  // Create actions section with delete button
  const actionsDiv = document.createElement('div');
  actionsDiv.className = 'expense-actions';
  
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'btn-delete';
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', () => deleteExpense(expense.id));
  
  actionsDiv.appendChild(deleteBtn);
  
  // Combine sections
  item.appendChild(infoDiv);
  item.appendChild(actionsDiv);
  
  return item;
}

/**
 * Update the total amount display
 * Formats the total as currency and updates the DOM
 */
function updateTotal() {
  const total = calculateTotal();
  totalAmountDisplay.textContent = `$${total.toFixed(2)}`;
}

// ============================================
// LocalStorage Functions
// ============================================

/**
 * Save all expenses to localStorage
 * Converts expenses array to JSON and stores it
 */
function saveExpensesToStorage() {
  try {
    const jsonData = JSON.stringify(expenses);
    localStorage.setItem(STORAGE_KEY, jsonData);
  } catch (error) {
    console.error('Error saving expenses to localStorage:', error);
  }
}

/**
 * Load expenses from localStorage
 * Retrieves and parses saved expenses data
 */
function loadExpensesFromStorage() {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);
    if (storedData) {
      expenses = JSON.parse(storedData);
    }
  } catch (error) {
    console.error('Error loading expenses from localStorage:', error);
    expenses = [];
  }
}

// ============================================
// Start Application
// ============================================

// Initialize the app when the DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}

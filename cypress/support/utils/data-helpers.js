// cypress/support/utils/data-helpers.js
// Data manipulation utilities

/**
 * Generate random user data
 */
export const generateUserData = () => {
  const timestamp = Date.now()
  return {
    firstName: `John${timestamp}`,
    lastName: `Doe${timestamp}`,
    email: `user${timestamp}@example.com`,
    password: 'SecurePass123!',
    phone: `555-${String(timestamp).slice(-7)}`,
    dateOfBirth: '1990-01-01'
  }
}

/**
 * Generate random product data
 */
export const generateProductData = () => {
  const timestamp = Date.now()
  const products = ['Laptop', 'Phone', 'Tablet', 'Watch', 'Camera']
  const randomProduct = products[Math.floor(Math.random() * products.length)]
  
  return {
    name: `${randomProduct} ${timestamp}`,
    price: Math.floor(Math.random() * 1000) + 100,
    description: `High-quality ${randomProduct.toLowerCase()} for testing purposes`,
    category: 'Electronics',
    sku: `SKU${timestamp}`,
    inStock: true
  }
}

/**
 * Generate random address data
 */
export const generateAddressData = () => {
  const timestamp = Date.now()
  return {
    street: `${timestamp} Test Street`,
    city: 'Test City',
    state: 'CA',
    zipCode: '12345',
    country: 'United States'
  }
}

/**
 * Format currency for display
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount)
}

/**
 * Parse currency string to number
 */
export const parseCurrency = (currencyString) => {
  return parseFloat(currencyString.replace(/[^\d.-]/g, ''))
}

/**
 * Generate random string
 */
export const randomString = (length = 10) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * Generate random email
 */
export const randomEmail = (domain = 'example.com') => {
  return `${randomString(8)}@${domain}`
}

/**
 * Wait utility function
 */
export const wait = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * Deep clone object
 */
export const deepClone = (obj) => {
  return JSON.parse(JSON.stringify(obj))
}

/**
 * Validate email format
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Generate date range
 */
export const generateDateRange = (startDaysAgo, endDaysAgo = 0) => {
  const endDate = new Date()
  endDate.setDate(endDate.getDate() - endDaysAgo)
  
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - startDaysAgo)
  
  return {
    start: startDate.toISOString().split('T')[0],
    end: endDate.toISOString().split('T')[0]
  }
}

// Make functions available globally in Cypress
Cypress.Commands.add('generateUserData', generateUserData)
Cypress.Commands.add('generateProductData', generateProductData)
Cypress.Commands.add('generateAddressData', generateAddressData)
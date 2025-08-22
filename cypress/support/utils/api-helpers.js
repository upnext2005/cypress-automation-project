// cypress/support/utils/api-helpers.js
// API testing utilities

/**
 * Create API request with authentication
 */
export const authenticatedRequest = (method, url, body = null, token = null) => {
  const headers = {}
  
  if (token) {
    headers.Authorization = `Bearer ${token}`
  } else if (Cypress.env('API_TOKEN')) {
    headers.Authorization = `Bearer ${Cypress.env('API_TOKEN')}`
  }
  
  return cy.request({
    method,
    url,
    body,
    headers,
    failOnStatusCode: false
  })
}

/**
 * Login via API and return token
 */
export const loginViaAPI = (email, password) => {
  return cy.request({
    method: 'POST',
    url: `${Cypress.env('apiUrl')}/auth/login`,
    body: { email, password }
  }).then((response) => {
    expect(response.status).to.eq(200)
    expect(response.body.token).to.exist
    return response.body.token
  })
}

/**
 * Create user via API
 */
export const createUserViaAPI = (userData, token = null) => {
  return authenticatedRequest('POST', `${Cypress.env('apiUrl')}/users`, userData, token)
}

/**
 * Delete user via API
 */
export const deleteUserViaAPI = (userId, token = null) => {
  return authenticatedRequest('DELETE', `${Cypress.env('apiUrl')}/users/${userId}`, null, token)
}

/**
 * Get user profile via API
 */
export const getUserProfileViaAPI = (userId, token = null) => {
  return authenticatedRequest('GET', `${Cypress.env('apiUrl')}/users/${userId}`, null, token)
}

/**
 * Update user profile via API
 */
export const updateUserProfileViaAPI = (userId, userData, token = null) => {
  return authenticatedRequest('PUT', `${Cypress.env('apiUrl')}/users/${userId}`, userData, token)
}

/**
 * Create product via API
 */
export const createProductViaAPI = (productData, token = null) => {
  return authenticatedRequest('POST', `${Cypress.env('apiUrl')}/products`, productData, token)
}

/**
 * Delete product via API
 */
export const deleteProductViaAPI = (productId, token = null) => {
  return authenticatedRequest('DELETE', `${Cypress.env('apiUrl')}/products/${productId}`, null, token)
}

/**
 * Search products via API
 */
export const searchProductsViaAPI = (query, filters = {}) => {
  const params = new URLSearchParams({ q: query, ...filters })
  return cy.request({
    method: 'GET',
    url: `${Cypress.env('apiUrl')}/products/search?${params}`,
    failOnStatusCode: false
  })
}

/**
 * Add item to cart via API
 */
export const addToCartViaAPI = (productId, quantity = 1, token = null) => {
  return authenticatedRequest('POST', `${Cypress.env('apiUrl')}/cart`, 
    { productId, quantity }, token)
}

/**
 * Get cart contents via API
 */
export const getCartViaAPI = (token = null) => {
  return authenticatedRequest('GET', `${Cypress.env('apiUrl')}/cart`, null, token)
}

/**
 * Clear cart via API
 */
export const clearCartViaAPI = (token = null) => {
  return authenticatedRequest('DELETE', `${Cypress.env('apiUrl')}/cart`, null, token)
}

/**
 * Create order via API
 */
export const createOrderViaAPI = (orderData, token = null) => {
  return authenticatedRequest('POST', `${Cypress.env('apiUrl')}/orders`, orderData, token)
}

/**
 * Get order status via API
 */
export const getOrderStatusViaAPI = (orderId, token = null) => {
  return authenticatedRequest('GET', `${Cypress.env('apiUrl')}/orders/${orderId}`, null, token)
}

/**
 * Validate API response structure
 */
export const validateAPIResponse = (response, expectedSchema) => {
  expect(response.status).to.be.oneOf([200, 201, 204])
  expect(response.body).to.exist
  
  if (expectedSchema) {
    Object.keys(expectedSchema).forEach(key => {
      expect(response.body).to.have.property(key)
      if (expectedSchema[key] === 'array') {
        expect(response.body[key]).to.be.an('array')
      } else if (expectedSchema[key] === 'object') {
        expect(response.body[key]).to.be.an('object')
      } else if (expectedSchema[key] === 'string') {
        expect(response.body[key]).to.be.a('string')
      } else if (expectedSchema[key] === 'number') {
        expect(response.body[key]).to.be.a('number')
      }
    })
  }
}

/**
 * Handle API errors gracefully
 */
export const handleAPIError = (response, expectedErrors = []) => {
  if (expectedErrors.includes(response.status)) {
    return response
  }
  
  if (response.status >= 400) {
    cy.log(`API Error: ${response.status} - ${response.body?.message || 'Unknown error'}`)
    throw new Error(`API request failed with status ${response.status}`)
  }
  
  return response
}

// Make functions available as Cypress commands
Cypress.Commands.add('loginViaAPI', loginViaAPI)
Cypress.Commands.add('createUserViaAPI', createUserViaAPI)
Cypress.Commands.add('createProductViaAPI', createProductViaAPI)
Cypress.Commands.add('addToCartViaAPI', addToCartViaAPI)
Cypress.Commands.add('validateAPIResponse', validateAPIResponse)
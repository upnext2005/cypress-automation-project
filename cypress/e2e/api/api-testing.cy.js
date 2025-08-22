// cypress/e2e/api/api-testing.cy.js
// API Testing Examples

describe('API Testing', () => {
  it('should test REST API endpoints', () => {
    // GET request
    cy.request('GET', '/api/users').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('users')
      expect(response.body.users).to.be.an('array')
    })

    // POST request with authentication
    cy.request({
      method: 'POST',
      url: '/api/posts',
      headers: {
        'Authorization': 'Bearer token123'
      },
      body: {
        title: 'New Post',
        content: 'Post content'
      }
    }).then((response) => {
      expect(response.status).to.eq(201)
      expect(response.body.id).to.exist
    })
  })

  it('should handle API authentication', () => {
    // Login via API
    cy.request({
      method: 'POST',
      url: '/api/auth/login',
      body: {
        email: 'admin@example.com',
        password: 'password123'
      }
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body.token).to.exist
      
      const token = response.body.token
      
      // Use token for authenticated request
      cy.request({
        method: 'GET',
        url: '/api/profile',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body.user).to.exist
      })
    })
  })

  it('should test error responses', () => {
    cy.request({
      method: 'GET',
      url: '/api/users/999999',
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404)
      expect(response.body.error).to.contain('User not found')
    })
  })
})
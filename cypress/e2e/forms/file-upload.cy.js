// cypress/e2e/forms/file-upload.cy.js
// File Upload Tests

describe('File Upload', () => {
  beforeEach(() => {
    cy.visit('/upload')
  })

  it('should upload single file', () => {
    // Upload from fixtures
    cy.get('[data-cy="file-input"]').selectFile('cypress/fixtures/sample.pdf')
    cy.get('[data-cy="upload-button"]').click()
    
    cy.get('[data-cy="success-message"]').should('contain', 'File uploaded')
  })

  it('should upload multiple files', () => {
    cy.get('[data-cy="file-input"]').selectFile([
      'cypress/fixtures/image1.jpg',
      'cypress/fixtures/image2.jpg'
    ])
    
    cy.get('[data-cy="file-list"]').should('contain', 'image1.jpg')
    cy.get('[data-cy="file-list"]').should('contain', 'image2.jpg')
  })

  it('should handle drag and drop upload', () => {
    cy.get('[data-cy="drop-zone"]').selectFile('cypress/fixtures/document.pdf', {
      action: 'drag-drop'
    })
    
    cy.get('[data-cy="drop-zone"]').should('contain', 'document.pdf')
  })

  it('should validate file types', () => {
    cy.get('[data-cy="file-input"]').selectFile('cypress/fixtures/invalid.txt')
    cy.get('[data-cy="upload-button"]').click()
    
    cy.get('[data-cy="error-message"]').should('contain', 'Invalid file type')
  })

  it('should validate file size', () => {
    // Mock large file
    cy.get('[data-cy="file-input"]').selectFile({
      contents: 'a'.repeat(10000000), // 10MB
      fileName: 'large-file.txt'
    })
    
    cy.get('[data-cy="error-message"]').should('contain', 'File too large')
  })
})
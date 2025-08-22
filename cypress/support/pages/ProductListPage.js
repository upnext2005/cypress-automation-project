// cypress/support/pages/ProductListPage.js
// Product List Page Object Model with Components

import Modal from '../components/Modal'

class ProductListPage {
  get searchInput() { return cy.get('[data-cy="search-input"]') }
  get sortDropdown() { return cy.get('[data-cy="sort-dropdown"]') }
  get productCards() { return cy.get('[data-cy="product-card"]') }
  get paginationNext() { return cy.get('[data-cy="pagination-next"]') }
  get paginationPrev() { return cy.get('[data-cy="pagination-prev"]') }
  get categoryFilter() { return cy.get('[data-cy="category-filter"]') }
  get priceRangeMin() { return cy.get('[data-cy="price-min"]') }
  get priceRangeMax() { return cy.get('[data-cy="price-max"]') }
  get filterButton() { return cy.get('[data-cy="apply-filters"]') }

  visit() {
    cy.visit('/products')
    return this
  }

  search(term) {
    this.searchInput.clear().type(term).type('{enter}')
    return this
  }

  sortBy(option) {
    this.sortDropdown.select(option)
    return this
  }

  filterByCategory(category) {
    this.categoryFilter.select(category)
    this.filterButton.click()
    return this
  }

  filterByPriceRange(min, max) {
    this.priceRangeMin.clear().type(min)
    this.priceRangeMax.clear().type(max)
    this.filterButton.click()
    return this
  }

  getProduct(index) {
    return new ProductCard(this.productCards.eq(index))
  }

  getProductByName(name) {
    return new ProductCard(this.productCards.contains(name).parent('[data-cy="product-card"]'))
  }

  // Assertions
  shouldHaveProducts(count) {
    this.productCards.should('have.length', count)
    return this
  }

  shouldContainProduct(productName) {
    this.productCards.should('contain', productName)
    return this
  }

  goToNextPage() {
    this.paginationNext.click()
    return this
  }

  goToPrevPage() {
    this.paginationPrev.click()
    return this
  }
}

class ProductCard {
  constructor(element) {
    this.element = element
  }

  get title() { return this.element.find('[data-cy="product-title"]') }
  get price() { return this.element.find('[data-cy="product-price"]') }
  get image() { return this.element.find('[data-cy="product-image"]') }
  get addToCartButton() { return this.element.find('[data-cy="add-to-cart"]') }
  get viewDetailsButton() { return this.element.find('[data-cy="view-details"]') }
  get favoriteButton() { return this.element.find('[data-cy="favorite"]') }

  addToCart() {
    this.addToCartButton.click()
    return new Modal('[data-cy="add-to-cart-modal"]')
  }

  viewDetails() {
    this.viewDetailsButton.click()
    return this
  }

  addToFavorites() {
    this.favoriteButton.click()
    return this
  }

  // Assertions
  shouldHaveTitle(title) {
    this.title.should('contain', title)
    return this
  }

  shouldHavePrice(price) {
    this.price.should('contain', price)
    return this
  }

  shouldBeVisible() {
    this.element.should('be.visible')
    return this
  }
}

export { ProductListPage, ProductCard }
export default ProductListPage
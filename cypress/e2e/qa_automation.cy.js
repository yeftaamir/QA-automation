describe('Verifikasi fungsi login', () => {
  it('TC-01 Login dengan username dan password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name = "username"]').type('Admin')
    cy.get('[name = "password"]').type('admin123')
    cy.get('[type = "submit"]').click()
    // cy.url().should('include', 'inventory.html')
  })
})
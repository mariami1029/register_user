describe('Auth Tests', () => {

  let user

  beforeEach(() => {
    cy.fixture('userData').then((data) => {
      user = data
    })
  })

  it('Test Case 1: Register User', () => {

    cy.visitWebsite()
    cy.clickSignupLogin()

    cy.registerUser(user)

    cy.contains('Account Created!').should('be.visible')

    cy.get('[data-qa="continue-button"]').click()

    cy.contains('Logged in as').should('be.visible')
  })

  it('Test Case 2: Login User with correct email and password', () => {

    cy.visitWebsite()
    cy.clickSignupLogin()

    cy.loginUser(user.email, user.password)

    cy.contains('Logged in as').should('be.visible')
  })

  it('Test Case 3: Login User with incorrect email and password', () => {

    cy.visitWebsite()
    cy.clickSignupLogin()

    cy.loginUser(user.incorrectEmail, user.incorrectPassword)

    cy.contains('Your email or password is incorrect!')
      .should('be.visible')
  })

})
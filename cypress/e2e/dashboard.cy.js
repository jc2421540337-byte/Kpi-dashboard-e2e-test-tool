describe('KPI Dashboard UI Test', () => {

  beforeEach(() => {
    cy.visit('http://localhost:5173');
  });

  it('should load dashboard and display KPI cards', () => {
    cy.contains('KPI System');

    cy.contains('Total Cost');
    cy.contains('Avg Productivity');
    cy.contains('Total Records');
  });

  it('should switch to Manage tab', () => {
    cy.contains('Manage Data').click();
    cy.contains('Add'); 
  });

  it('should add a new record', () => {
  cy.contains('Manage Data').click();

  cy.get('input[name="day"]').type('Fri');
  cy.get('input[name="fuel"]').type('100');
  cy.get('input[name="productivity"]').type('200');
  cy.get('input[name="cost"]').type('3000');

  cy.contains('Add').click();

  cy.contains('Fri'); 
});

});
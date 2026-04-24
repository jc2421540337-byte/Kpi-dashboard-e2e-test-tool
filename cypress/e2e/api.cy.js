describe('KPI API Test', () => {

  it('should fetch KPI data', () => {
    cy.request('http://127.0.0.1:5000/api/kpi')
      .its('status')
      .should('eq', 200);
  });

  it('should create new KPI record', () => {
    cy.request('POST', 'http://127.0.0.1:5000/api/kpi', {
      day: 'Sun',
      fuel: 80,
      productivity: 150,
      cost: 1800
    }).then((res) => {
      expect(res.body.status).to.eq('success');
    });
  });
});
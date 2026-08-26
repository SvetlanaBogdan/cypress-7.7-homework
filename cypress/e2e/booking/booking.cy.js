const selectors = require("../../fixtures/selectors.json");
describe("Бронирование билета", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Успешное бронирование билета", () => {
    cy.get(selectors.booking.movieTime)
      .not(selectors.booking.disabledMovieTime)
      .first()
      .click();

    cy.get(selectors.booking.seat).first().click();

    cy.contains("Забронировать").click();

    cy.contains("Вы выбрали билеты:").should("be.visible");
  });
});

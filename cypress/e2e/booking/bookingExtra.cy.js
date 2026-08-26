const selectors = require("../../fixtures/selectors.json");

describe("Дополнительные тесты бронирования", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Кнопка бронирования недоступна без выбора места", () => {
    cy.get(selectors.booking.movieTime)
      .not(selectors.booking.disabledMovieTime)
      .first()
      .click();

    cy.contains("Забронировать").should("be.disabled");
  });
});

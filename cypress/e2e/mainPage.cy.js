const selectors = require("../fixtures/selectors.json");

describe("Главная страница", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Отображается логотип сайта", () => {
    cy.contains("Идёмвкино").should("be.visible");
  });

  it("Отображается панель выбора даты", () => {
    cy.get(selectors.mainPage.datePanel).should("be.visible");
  });

  it("Отображается список фильмов", () => {
    cy.get(selectors.mainPage.movies).should("have.length.greaterThan", 0);
  });
});

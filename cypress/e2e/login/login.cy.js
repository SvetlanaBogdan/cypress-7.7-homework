const login = require("../../fixtures/login.json");
const selectors = require("../../fixtures/selectors.json");

describe("Авторизация в админке", () => {
  beforeEach(() => {
    cy.visit("http://qamid.tmweb.ru/admin");
  });

  it("Успешная авторизация", () => {
    const user = login.happy;

    cy.get(selectors.login.email).type(user.email);
    cy.get(selectors.login.password).type(user.password);

    cy.contains("Авторизоваться").click();

    cy.get(selectors.login.adminTitle)
      .first()
      .should("be.visible")
      .and("contain.text", "Управление залами");
  });

  it("Неуспешная авторизация", () => {
    const user = login.sad;

    cy.get(selectors.login.email).type(user.email);
    cy.get(selectors.login.password).type(user.password);

    cy.contains("Авторизоваться").click();

    cy.contains("Ошибка авторизации!").should("be.visible");
  });
});

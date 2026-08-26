const selectors = require("../../fixtures/selectors.json");

describe("Дополнительные тесты авторизации", () => {
  beforeEach(() => {
    cy.visit("http://qamid.tmweb.ru/admin");
  });

  it("Отображаются поля логина и пароля", () => {
    cy.get(selectors.login.email).should("be.visible");
    cy.get(selectors.login.password).should("be.visible");
  });
});

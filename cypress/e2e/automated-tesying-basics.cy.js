describe("Comprehensive Automation Practice Suite", () => {
  beforeEach(() => {
    cy.visit("https://testautomationpractice.blogspot.com/");
  });

  it("Part E: Assertions Practice Suite", () => {
    cy.get(".title").should("be.visible");
    cy.get("#name").should("exist");
    cy.get(".form-group").first().should("contain", "Name:");
    cy.get("button.start").should("have.text", "START");
    cy.get("#name").type("Alex").should("have.value", "Alex");
    cy.get("table").first().find("th").should("have.length", 4);
    cy.get("#email").should("be.enabled");
    cy.get("#name").should("not.be.disabled");
    cy.get("#male").check().should("be.checked");
    cy.get(".wikipedia-search-wiki-link").should(
      "have.attr",
      "target",
      "_blank",
    );
  });

  it("Part F: Working with Elements Suite", () => {
    cy.get('button.onclick, button[onclick="myFunction()"]').first().click();
    cy.get("#sunday").check().should("be.checked");
    cy.get("#male").check().should("be.checked");
    cy.get("#name").clear().type("Jane Doe").should("have.value", "Jane Doe");
    cy.get("#email")
      .clear()
      .type("jane@example.com")
      .should("have.value", "jane@example.com");
    cy.get("#country").select("Japan").should("have.value", "japan");
    cy.get("#textarea")
      .clear()
      .type("Automating a long paragraph comment section.")
      .should("have.value", "Automating a long paragraph comment section.");
    cy.get("a.wikipedia-search-wiki-link").should(
      "have.attr",
      "target",
      "_blank",
    );
    cy.get("img.wikipedia-icon").should("be.visible");
  });

  it("Part H: Forms Practice Suite", () => {
    cy.get("#name").type("Alex");
    cy.get("#email").type("alex@example.com");
    cy.get("#phone").type("1234567890");
    cy.get("#textarea").type("123 Automation Lane, QA City");
    cy.get("#male").check().should("be.checked");
    cy.get("#sunday").check().should("be.checked");
    cy.get("#country").select("United States").should("have.value", "usa");
    cy.get("#name").should("have.value", "Alex");
    cy.get("#email").should("have.value", "alex@example.com");
  });

  it("Part I: Tables", () => {
    cy.get("#productTable tbody tr").should("have.length", 5);
    cy.get("#productTable thead th").should("have.length", 4);

    cy.get("#productTable tbody tr")
      .eq(0)
      .within(() => {
        cy.get("td").eq(0).should("contain", "1");
        cy.get("td").eq(1).should("contain", "Product 1");
        cy.get("td").eq(2).should("contain", "$10.99");
      });

    cy.get("#productTable tbody tr")
      .eq(0)
      .within(() => {
        cy.get('input[type="checkbox"]').check().should("be.checked");
      });

    cy.get("#productTable thead th").eq(0).should("contain", "ID");
    cy.get("#productTable thead th").eq(1).should("contain", "Name");
    cy.get("#productTable thead th").eq(2).should("contain", "Price");
    cy.get("#productTable thead th").eq(3).should("contain", "Select");
  });

  it("Part J: Browser Interactions", () => {
    cy.get("#Wikipedia1_wikipedia-search-input").type("Cypress{enter}");
    cy.go("back");
    cy.url().should("include", "testautomationpractice");

    cy.get("#Wikipedia1_wikipedia-search-input").type("Cypress{enter}");
    cy.go("back");
    cy.go("forward");
    cy.url().should("include", "testautomationpractice");

    cy.get("#name").type("Test Name");
    cy.get("#name").should("have.value", "Test Name");
    cy.reload();
    cy.get("#name").should("have.value", "");

    cy.get("a.wikipedia-search-wiki-link")
      .first()
      .invoke("removeAttr", "target")
      .click();
    cy.url().should("include", "wikipedia");

    cy.go("back");

    cy.on("window:alert", (alertText) => {
      expect(alertText).to.equal("I am an alert box!");
    });
    cy.get('button[onclick="myFunctionAlert()"]').click();

    cy.on("window:confirm", (confirmText) => {
      expect(confirmText).to.equal("Press a button!");
      return true;
    });
    cy.get('button[onclick="myFunctionConfirm()"]').click();
    cy.get("#demo").should("contain.text", "You pressed OK!");

    cy.on("window:confirm", (confirmText) => {
      expect(confirmText).to.equal("Press a button!");
      return false;
    });
    cy.get('button[onclick="myFunctionConfirm()"]').click();
    cy.get("#demo").should("contain.text", "You pressed Cancel!");

    cy.window().then((win) => {
      cy.stub(win, "prompt").returns("Cypress Test");
    });
    cy.get('button[onclick="myFunctionPrompt()"]').click();
    cy.get("#demo").should("contain.text", "Hello Cypress Test!");
  });

  it("Part K: Keyboard Actions Suite", () => {
    cy.get("#name").type("Testing Keyboard Keys");
    cy.get("#name").type("{selectall}{backspace}").should("have.value", "");
    cy.get("#name").type("SubmitForm{enter}");
    cy.get("body").type("{uparrow}").type("{downarrow}");
    cy.get("body").type("{leftarrow}").type("{rightarrow}");
    cy.get("body").type("{esc}");
  });

  it("Part L: Scrolling Practice Suite", () => {
    cy.scrollTo("bottom");
    cy.scrollTo("top");
    cy.get("#productTable").scrollIntoView();
    cy.get("#productTable").should("be.visible");
  });

  it("Part M: File Upload", () => {
    cy.writeFile("cypress/fixtures/sample.txt", "Mock text file contents");
    cy.get('input[type="file"]')
      .first()
      .selectFile("cypress/fixtures/sample.txt", { force: true });

    cy.writeFile(
      "cypress/fixtures/sample-image.png",
      "Mock image file contents",
    );
    cy.get('input[type="file"]')
      .first()
      .selectFile("cypress/fixtures/sample-image.png", { force: true });

    cy.writeFile(
      "cypress/fixtures/sample-document.pdf",
      "Mock PDF document contents",
    );
    cy.get('input[type="file"]')
      .first()
      .selectFile("cypress/fixtures/sample-document.pdf", { force: true });
  });

  it("Part N: Mini Project - End-to-End Automation Suite", () => {
    cy.get("#name").type("Alex Mercer").should("have.value", "Alex Mercer");
    cy.get("#email")
      .type("alex.mercer@example.com")
      .should("have.value", "alex.mercer@example.com");
    cy.get("#country").select("Canada").should("have.value", "canada");

    cy.get("#sunday").check().should("be.checked");
    cy.get("#monday").check().should("be.checked");
    cy.get("#sunday").uncheck().should("not.be.checked");
    cy.get("#male").check().should("be.checked");
    cy.get("#female").should("not.be.checked");

    cy.writeFile("cypress/fixtures/sample.txt", "Mock content for file upload");
    cy.get('input[type="file"]')
      .first()
      .selectFile("cypress/fixtures/sample.txt", { force: true });

    cy.contains("Static Web Table").scrollIntoView().should("be.visible");

    cy.get("#name").should("have.value", "Alex Mercer");
    cy.get("#email").should("have.value", "alex.mercer@example.com");
    cy.get("#country").should("have.value", "canada");
    cy.get("#male").should("be.checked");
    cy.get("h1").should("contain", "Automation");
    cy.get("#name").should("be.visible");
    cy.get("table").first().find("tbody tr").should("have.length", 7);
  });
});

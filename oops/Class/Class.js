// ===============================
// BASIC CLASS IN JAVASCRIPT
// ===============================

// Class is a blueprint to create objects

class LoginPage {

  // variables (properties)
  username = "test_user";
  password = "12345";

  // method 1
  openPage() {
    console.log("Opening login page...");
  }

  // method 2
  enterUsername() {
    console.log("Entering username: " + this.username);
  }

  // method 3
  enterPassword() {
    console.log("Entering password: " + this.password);
  }

  // method 4
  clickLogin() {
    console.log("Clicking login button");
  }
}


// ===============================
// OBJECT CREATION
// ===============================

const login = new LoginPage();

login.openPage();
login.enterUsername();
login.enterPassword();
login.clickLogin();


// ===============================
// ANOTHER EXAMPLE (FOR PRACTICE)
// ===============================

class Product {

  name = "Laptop";
  price = 50000;

  showDetails() {
    console.log("Product: " + this.name);
    console.log("Price: " + this.price);
  }

  applyDiscount() {
    console.log("Discount applied");
  }
}

const p1 = new Product();

p1.showDetails();
p1.applyDiscount();


// ===============================
// IMPORTANT NOTES (REVISION)
// ===============================

// 1. class is a blueprint
// 2. object is created using 'new'
// 3. 'this' refers to current object
// 4. methods are functions inside class
// 5. no need to use 'function' keyword inside class
// 6. semicolon not required after methods
// 7. use camelCase for method names (best practice)


// ===============================
// PRACTICE TASK (DO YOURSELF)
// ===============================

// Create a class:
// class Cart
// properties: itemName, quantity
// methods:
// - addItem()
// - removeItem()
// - showCart()

// Then create object and call all methods
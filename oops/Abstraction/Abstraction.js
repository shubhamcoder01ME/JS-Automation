// ============================================
// 🔥 ABSTRACTION IN JAVASCRIPT (FULL NOTES)
// ============================================

// 👉 Abstraction = hiding implementation details
// 👉 Show only important functionality to user

// ============================================
// 1. BASIC EXAMPLE
// ============================================

class Car {

  start() {
    console.log("Car started");
  }

  drive() {
    console.log("Car is driving");
  }

  // internal working (hidden logic)
  engineWork() {
    console.log("Engine working internally...");
  }
}

const car = new Car();

car.start();
car.drive();

// ❌ User does not need to call internal method
// car.engineWork();


// ============================================
// 2. ABSTRACTION USING FUNCTIONS
// ============================================

function makePayment() {
  console.log("Processing payment...");
  validate();
  deductAmount();
  sendConfirmation();
}

// hidden functions (internal logic)
function validate() {
  console.log("Validating...");
}

function deductAmount() {
  console.log("Amount deducted");
}

function sendConfirmation() {
  console.log("Confirmation sent");
}

makePayment();


// ============================================
// 3. USING CLASS (REALISTIC)
// ============================================

class ATM {

  withdrawMoney() {
    console.log("Withdraw successful");

    // hidden steps
    this.#validatePin();
    this.#checkBalance();
  }

  // private methods (hidden logic)
  #validatePin() {
    console.log("PIN validated");
  }

  #checkBalance() {
    console.log("Balance checked");
  }
}

const atm = new ATM();
atm.withdrawMoney();

// ❌ Not accessible
// atm.#validatePin();


// ============================================
// 🔥 IMPORTANT NOTES (INTERVIEW)
// ============================================

// 1. Abstraction = hide internal details
// 2. Show only necessary functionality
// 3. Achieved using:
//    ✔ functions
//    ✔ classes
//    ✔ private methods (#)
// 4. Improves security and simplicity
// 5. User does not need to know internal working


// ============================================
// 🎯 QA REAL EXAMPLE (VERY IMPORTANT)
// ============================================

class LoginPage {

  login() {
    console.log("Login successful");

    // hidden steps
    this.#enterUsername();
    this.#enterPassword();
    this.#clickLogin();
  }

  #enterUsername() {
    console.log("Entering username");
  }

  #enterPassword() {
    console.log("Entering password");
  }

  #clickLogin() {
    console.log("Click login button");
  }
}

const login = new LoginPage();

// User only calls this
login.login();


// ============================================
// 🧪 PRACTICE TASK
// ============================================

// Create:
// class Order
// method: placeOrder()

// Inside:
// - validateOrder()
// - processPayment()
// - sendEmail()

// Make internal methods private (#)
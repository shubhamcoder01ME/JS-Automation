// ============================================
// 🔥 ENCAPSULATION IN JAVASCRIPT (FULL NOTES)
// ============================================

// 👉 Encapsulation = wrapping data (variables) + methods together
// 👉 Restrict direct access to data

// ============================================
// 1. BASIC ENCAPSULATION
// ============================================

class Employee {

  name = "Shubham";
  salary = 50000;

  getDetails() {
    console.log("Name:", this.name);
    console.log("Salary:", this.salary);
  }
}

const emp = new Employee();
emp.getDetails();


// ============================================
// 2. DATA HIDING USING PRIVATE VARIABLES 🔥
// ============================================

class BankAccount {

  // private variable (cannot access directly outside)
  #balance = 1000;

  // method to access private data
  getBalance() {
    console.log("Balance:", this.#balance);
  }

  // method to update private data
  deposit(amount) {
    this.#balance += amount;
    console.log("Amount deposited");
  }
}

const acc = new BankAccount();

acc.getBalance();
acc.deposit(500);
acc.getBalance();

// ❌ This will give error
// console.log(acc.#balance);


// ============================================
// 3. USING GETTERS AND SETTERS
// ============================================

class User {

  #password;

  setPassword(pass) {
    this.#password = pass;
  }

  getPassword() {
    console.log("Password is hidden");
  }
}

const user = new User();

user.setPassword("12345");
user.getPassword();


// ============================================
// 🔥 IMPORTANT NOTES (INTERVIEW)
// ============================================

// 1. Encapsulation = data + methods together
// 2. Data hiding using private variables (#)
// 3. Cannot access private data directly
// 4. Access using methods (getter/setter)
// 5. Improves security and control


// ============================================
// 🎯 QA REAL EXAMPLE (IMPORTANT)
// ============================================

class LoginPage {

  #password = "secret123";

  enterUsername() {
    console.log("Entering username");
  }

  enterPassword() {
    console.log("Entering password securely");
  }

  login() {
    console.log("Login performed");
  }
}

const login = new LoginPage();

login.enterUsername();
login.enterPassword();
login.login();

// ❌ Not allowed
// console.log(login.#password);


// ============================================
// 🧪 PRACTICE TASK
// ============================================

// Create:
// class Account
// private variable: #amount
// methods:
// - deposit()
// - withdraw()
// - getAmount()

// Try accessing #amount directly (should fail)
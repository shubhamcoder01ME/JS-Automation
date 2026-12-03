// =======================================================
// 🔥 JAVASCRIPT OOP - MASTER REVISION (INTERVIEW READY)
// =======================================================



// =======================================================
// 🔹 1. CLASS & OBJECT
// =======================================================

class User {
  name = "Guest";

  login() {
    console.log(this.name + " logged in");
  }
}

const user1 = new User();
user1.login();



// =======================================================
// 🔹 2. CONSTRUCTOR (INITIALIZATION)
// =======================================================

class Employee {
  constructor(name, role) {
    this.name = name;
    this.role = role;
  }

  getDetails() {
    console.log(this.name, this.role);
  }
}

const emp1 = new Employee("Shubham", "QA");
emp1.getDetails();



// =======================================================
// 🔹 3. INHERITANCE (extends)
// =======================================================

class BasePage {
  open() {
    console.log("Opening browser");
  }
}

class LoginPage extends BasePage {
  login() {
    console.log("Login action");
  }
}

const lp = new LoginPage();
lp.open();
lp.login();



// =======================================================
// 🔹 4. POLYMORPHISM (OVERRIDING)
// =======================================================

class Payment {
  pay() {
    console.log("Generic payment");
  }
}

class UPI extends Payment {
  pay() {
    console.log("UPI payment");
  }
}

class Card extends Payment {
  pay() {
    console.log("Card payment");
  }
}

const payments = [new UPI(), new Card()];
payments.forEach(p => p.pay());



// =======================================================
// 🔹 5. ENCAPSULATION (PRIVATE DATA)
// =======================================================

class Account {
  #balance = 1000;

  deposit(amount) {
    this.#balance += amount;
  }

  getBalance() {
    return this.#balance;
  }
}

const acc = new Account();
acc.deposit(500);
console.log(acc.getBalance());



// =======================================================
// 🔹 6. ABSTRACTION (HIDE LOGIC)
// =======================================================

class Order {
  placeOrder() {
    this.#validate();
    this.#payment();
    console.log("Order placed");
  }

  #validate() {
    console.log("Validating order...");
  }

  #payment() {
    console.log("Processing payment...");
  }
}

const order = new Order();
order.placeOrder();



// =======================================================
// 🔹 7. STATIC METHODS & PROPERTIES (IMPORTANT 🔥)
// =======================================================

class MathUtil {
  static add(a, b) {
    return a + b;
  }
}

console.log(MathUtil.add(10, 20)); // no object needed



// =======================================================
// 🔹 8. GETTERS & SETTERS
// =======================================================

class Person {
  #age;

  set age(value) {
    if (value > 0) this.#age = value;
  }

  get age() {
    return this.#age;
  }
}

const p = new Person();
p.age = 25;
console.log(p.age);



// =======================================================
// 🔹 9. METHOD CHAINING
// =======================================================

class Calculator {
  constructor() {
    this.value = 0;
  }

  add(num) {
    this.value += num;
    return this;
  }

  multiply(num) {
    this.value *= num;
    return this;
  }

  result() {
    console.log(this.value);
  }
}

new Calculator().add(5).multiply(2).result();



// =======================================================
// 🔹 10. PROTOTYPE (CORE JS CONCEPT 🔥)
// =======================================================

function Car() {}
Car.prototype.start = function () {
  console.log("Car started");
};

const c1 = new Car();
c1.start();



// =======================================================
// 🔹 11. OBJECT.CREATE (ADVANCED)
// =======================================================

const animal = {
  eat() {
    console.log("Eating...");
  }
};

const dog = Object.create(animal);
dog.bark = function () {
  console.log("Barking...");
};

dog.eat();
dog.bark();



// =======================================================
// 🔹 12. ACCESS SPECIFIERS
// =======================================================

// Public → default
// Private → #

// Already covered above



// =======================================================
// 🔹 13. REAL QA (PLAYWRIGHT STYLE)
// =======================================================

class BaseTest {
  open(page) {
    console.log("Opening URL");
  }
}

class LoginTest extends BaseTest {
  login(page) {
    console.log("Login test executed");
  }
}

const testObj = new LoginTest();
testObj.open();
testObj.login();



// =======================================================
// 🔥 FINAL INTERVIEW SUMMARY
// =======================================================

// Class → blueprint
// Object → instance
// Constructor → initialize
// Inheritance → extends
// Polymorphism → overriding
// Encapsulation → private (#)
// Abstraction → hide logic
// Static → class level
// Prototype → JS core inheritance
// Getter/Setter → controlled access



// =======================================================
// 🧪 PRACTICE TASK (VERY IMPORTANT)
// =======================================================

// 1. Create class Vehicle → start()
// 2. Create Car, Bike → override start()
// 3. Create Bank → private balance
// 4. Create Order → abstraction flow
// 5. Use static method for calculation

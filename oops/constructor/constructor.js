// ============================================
// 🔥 CONSTRUCTOR IN JAVASCRIPT (FULL NOTES)
// ============================================

// 👉 Constructor = special method in a class
// 👉 Runs automatically when object is created
// 👉 Used to initialize values

// ============================================
// 1. BASIC CONSTRUCTOR
// ============================================

class Student {

  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  showDetails() {
    console.log("Name:", this.name);
    console.log("Age:", this.age);
  }
}

const s1 = new Student("Shubham", 22);
s1.showDetails();


// ============================================
// 2. DEFAULT CONSTRUCTOR
// ============================================

class Car {

  constructor() {
    console.log("Car object created");
  }
}

const c1 = new Car();


// ============================================
// 3. PARAMETERIZED CONSTRUCTOR (IMPORTANT 🔥)
// ============================================

class Product {

  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  display() {
    console.log(this.name, this.price);
  }
}

const p1 = new Product("Laptop", 50000);
p1.display();


// ============================================
// 4. MULTIPLE OBJECTS
// ============================================

const p2 = new Product("Mobile", 20000);
const p3 = new Product("Tablet", 30000);

p2.display();
p3.display();


// ============================================
// 🔥 IMPORTANT NOTES (INTERVIEW)
// ============================================

// 1. Constructor name is always 'constructor'
// 2. Only one constructor allowed in a class
// 3. Automatically called when object is created
// 4. Used to initialize variables
// 5. 'this' refers to current object
// 6. If not defined, JS provides default constructor


// ============================================
// 🎯 QA REAL EXAMPLE (VERY IMPORTANT)
// ============================================

class LoginPage {

  constructor(page) {
    this.page = page;  // Playwright page object
  }

  async login() {
    await this.page.fill('#username', 'testuser');
    await this.page.fill('#password', '12345');
    await this.page.click('#login');

    console.log("Login done");
  }
}

// Usage (in test)
// const login = new LoginPage(page);
// await login.login();


// ============================================
// 🧪 PRACTICE TASK
// ============================================

// Create:
// class User
// constructor(name, email)

// method: showUser()

// Create 2 objects with different data
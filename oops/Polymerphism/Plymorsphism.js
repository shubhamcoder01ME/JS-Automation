// ============================================
// 🔥 POLYMORPHISM IN JAVASCRIPT (FULL NOTES)
// ============================================

// 👉 Polymorphism = "many forms"
// 👉 Same method name behaves differently

// ============================================
// 1. METHOD OVERLOADING (NOT DIRECT IN JS ❌)
// ============================================

// JS does NOT support method overloading like Java
// But we can achieve it using parameters

class Calculator {

  add(a, b, c) {
    if (c !== undefined) {
      console.log("Adding 3 numbers:", a + b + c);
    } else {
      console.log("Adding 2 numbers:", a + b);
    }
  }
}

const calc = new Calculator();
calc.add(10, 20);
calc.add(10, 20, 30);


// ============================================
// 2. METHOD OVERRIDING (IMPORTANT 🔥)
// ============================================

class Animal {
  speak() {
    console.log("Animal makes sound");
  }
}

class Dog extends Animal {
  speak() {
    console.log("Dog barks");
  }
}

const d = new Dog();
d.speak(); // Dog barks (overridden method)


// ============================================
// 3. RUNTIME POLYMORPHISM
// ============================================

class Shape {
  draw() {
    console.log("Drawing shape");
  }
}

class Circle extends Shape {
  draw() {
    console.log("Drawing Circle");
  }
}

class Square extends Shape {
  draw() {
    console.log("Drawing Square");
  }
}

const shapes = [new Circle(), new Square()];

shapes.forEach(shape => {
  shape.draw();  // different output for same method
});


// ============================================
// 🔥 IMPORTANT NOTES (INTERVIEW)
// ============================================

// 1. Polymorphism = one method, many behaviors
// 2. Achieved using:
//    ✔ Method Overriding (main)
//    ✔ Dynamic behavior at runtime
// 3. JS does NOT support true method overloading
// 4. Overriding happens in child class
// 5. Improves flexibility and scalability


// ============================================
// 🎯 QA REAL EXAMPLE (VERY IMPORTANT)
// ============================================

class BasePage {
  click() {
    console.log("Clicking element");
  }
}

class LoginPage extends BasePage {
  click() {
    console.log("Clicking login button");
  }
}

class DashboardPage extends BasePage {
  click() {
    console.log("Clicking dashboard element");
  }
}

const pages = [new LoginPage(), new DashboardPage()];

pages.forEach(page => {
  page.click();  // different behavior
});


// ============================================
// 🧪 PRACTICE TASK
// ============================================

// Create:
// class Payment -> method pay()
// class UPI extends Payment -> override pay()
// class Card extends Payment -> override pay()

// Call using array and loop (like above)
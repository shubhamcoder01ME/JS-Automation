// ============================================
// 🔥 INHERITANCE IN JAVASCRIPT (FULL NOTES)
// ============================================

// 👉 Inheritance = one class can use properties & methods of another class
// 👉 Keyword: extends

// ============================================
// 1. SINGLE INHERITANCE
// ============================================

class Animal {
  eat() {
    console.log("Animal is eating");
  }
}

class Dog extends Animal {
  bark() {
    console.log("Dog is barking");
  }
}

const dog = new Dog();
dog.eat();   // from parent
dog.bark();  // from child


// ============================================
// 2. MULTILEVEL INHERITANCE
// ============================================

class A {
  methodA() {
    console.log("Class A");
  }
}

class B extends A {
  methodB() {
    console.log("Class B");
  }
}

class C extends B {
  methodC() {
    console.log("Class C");
  }
}

const obj = new C();
obj.methodA(); // from A
obj.methodB(); // from B
obj.methodC(); // from C


// ============================================
// 3. HIERARCHICAL INHERITANCE
// ============================================

class Parent {
  common() {
    console.log("Common method");
  }
}

class Child1 extends Parent {
  method1() {
    console.log("Child1 method");
  }
}

class Child2 extends Parent {
  method2() {
    console.log("Child2 method");
  }
}

const c1 = new Child1();
c1.common();
c1.method1();

const c2 = new Child2();
c2.common();
c2.method2();


// ============================================
// 4. MULTIPLE INHERITANCE (NOT SUPPORTED ❌)
// ============================================

// JavaScript does NOT support multiple inheritance with classes

/*
class A {}
class B {}

// ❌ ERROR (not allowed)
class C extends A, B {}
*/


// ============================================
// 5. HYBRID INHERITANCE (NOT DIRECT ❌)
// ============================================

// JS does not support hybrid inheritance directly with classes
// Can be achieved using mixins (advanced - skip for now)


// ============================================
// 🔥 IMPORTANT NOTES (INTERVIEW)
// ============================================

// 1. 'extends' is used for inheritance
// 2. child class gets parent methods
// 3. code reuse (very important in automation)
// 4. JS supports:
//    ✔ Single
//    ✔ Multilevel
//    ✔ Hierarchical
//    ❌ Multiple (not directly)
// 5. object of child can access both parent + child methods


// ============================================
// 🎯 QA REAL EXAMPLE (IMPORTANT)
// ============================================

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

class DashboardPage extends BasePage {
  verify() {
    console.log("Dashboard verification");
  }
}

const loginPage = new LoginPage();
loginPage.open();   // parent
loginPage.login();  // child

const dash = new DashboardPage();
dash.open();   // parent
dash.verify(); // child


// ============================================
// 🧪 PRACTICE TASK
// ============================================

// Create:
// class Vehicle -> method start()
// class Car extends Vehicle -> method drive()
// class Bike extends Vehicle -> method ride()

// Then create objects and call all methods
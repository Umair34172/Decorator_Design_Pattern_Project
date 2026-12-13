/* ==========================================================
   coffee.js  -  COMPONENT side of the Decorator Pattern
   Coffee (base interface) + 4 concrete coffees.
   ========================================================== */

// Base class: defines the common interface every coffee must follow.
class Coffee {
  getDescription() {
    throw new Error("getDescription() must be implemented by a subclass");
  }
  getCost() {
    throw new Error("getCost() must be implemented by a subclass");
  }
}

class Espresso extends Coffee {
  getDescription() { return "Espresso"; }
  getCost() { return 3.00; }
}

class Cappuccino extends Coffee {
  getDescription() { return "Cappuccino"; }
  getCost() { return 4.00; }
}

class Latte extends Coffee {
  getDescription() { return "Latte"; }
  getCost() { return 5.00; }
}

class Mocha extends Coffee {
  getDescription() { return "Mocha"; }
  getCost() { return 5.50; }
}

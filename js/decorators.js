/* ==========================================================
   decorators.js  -  DECORATOR side of the Decorator Pattern
   A decorator IS a Coffee and also HAS a Coffee inside it.
   Each decorator adds its own text and price on top of the
   coffee it wraps.
   ========================================================== */

// Base decorator: stores the wrapped coffee and delegates to it.
class CoffeeDecorator extends Coffee {
  constructor(coffee) {
    super();
    this.coffee = coffee; // the object being wrapped
  }
  getDescription() { return this.coffee.getDescription(); }
  getCost() { return this.coffee.getCost(); }
}

// Concrete decorators. LABEL and PRICE are only used by the UI to
// show names/prices on buttons; the TOTAL always comes from getCost().
class ExtraMilk extends CoffeeDecorator {
  static LABEL = "Extra Milk";
  static PRICE = 0.50;
  getDescription() { return this.coffee.getDescription() + ", Extra Milk"; }
  getCost() { return this.coffee.getCost() + 0.50; }
}

class Chocolate extends CoffeeDecorator {
  static LABEL = "Chocolate";
  static PRICE = 1.00;
  getDescription() { return this.coffee.getDescription() + ", Chocolate"; }
  getCost() { return this.coffee.getCost() + 1.00; }
}

class Caramel extends CoffeeDecorator {
  static LABEL = "Caramel";
  static PRICE = 1.50;
  getDescription() { return this.coffee.getDescription() + ", Caramel"; }
  getCost() { return this.coffee.getCost() + 1.50; }
}

class WhippedCream extends CoffeeDecorator {
  static LABEL = "Whipped Cream";
  static PRICE = 1.00;
  getDescription() { return this.coffee.getDescription() + ", Whipped Cream"; }
  getCost() { return this.coffee.getCost() + 1.00; }
}

# CoffeeCraft: Project Documentation

## 1. Project Introduction
CoffeeCraft is a web application for a coffee shop. Customers choose a coffee, add toppings, see the price change instantly and place an order. It is our Object-Oriented Programming class project and it shows the **Decorator Design Pattern**.

## 2. Problem Statement
A coffee can have many combinations of extras (milk, chocolate, caramel, cream). If we made one class for every combination (for example `LatteWithChocolateAndCaramel`), we would need dozens of classes, and every new topping would double the number. This is hard to maintain.

## 3. Project Objectives
- Build a working coffee ordering website using only HTML, CSS and JavaScript.
- Implement the Decorator Pattern with real ES6 classes.
- Calculate descriptions and prices using the pattern, not a separate formula.
- Provide a clean, responsive and easy-to-use interface.

## 4. Proposed Solution
We create one class for each coffee and one class for each topping. A topping class "wraps" a coffee object and adds its own text and price. Toppings can be wrapped in any order and any number of times, so we never need a class for each combination.

## 5. Technologies Used
- HTML5: page structure
- CSS3: styling, layout (Grid and Flexbox), responsive design
- JavaScript (ES6 classes): pattern and user interface
- Google Fonts and Unsplash images (optional, with fallbacks)

## 6. Explanation of the Decorator Design Pattern
The Decorator Pattern lets us add new behavior to an object **at run time** by putting it inside a wrapper object. The wrapper has the same interface as the object inside it, so the rest of the program treats both in the same way.

Parts of the pattern:
- **Component:** the common interface (`Coffee`).
- **Concrete Component:** the basic object (`Espresso`, `Cappuccino`, `Latte`, `Mocha`).
- **Decorator:** a class that holds a Component and has the same interface (`CoffeeDecorator`).
- **Concrete Decorator:** adds the extra behavior (`ExtraMilk`, `Chocolate`, `Caramel`, `WhippedCream`).

## 7. Class Responsibilities
| Class | File | Responsibility |
|---|---|---|
| `Coffee` | coffee.js | Defines `getDescription()` and `getCost()` |
| `Espresso`, `Cappuccino`, `Latte`, `Mocha` | coffee.js | Return their own name and base price ($3.00, $4.00, $5.00, $5.50) |
| `CoffeeDecorator` | decorators.js | Stores the wrapped coffee and passes calls to it |
| `ExtraMilk` | decorators.js | Adds ", Extra Milk" and $0.50 |
| `Chocolate` | decorators.js | Adds ", Chocolate" and $1.00 |
| `Caramel` | decorators.js | Adds ", Caramel" and $1.50 |
| `WhippedCream` | decorators.js | Adds ", Whipped Cream" and $1.00 |
| App code | app.js | Shows the UI, keeps the selection, rebuilds the decorated object on every change |

## 8. How the Decorator Pattern Works in CoffeeCraft
1. The customer selects a coffee. The app remembers its key (for example `latte`).
2. The customer adds toppings. The app remembers them in a list, in the order added.
3. The function `buildOrder()` creates the base coffee and wraps it once per topping:
```js
let order = new Latte();
order = new Chocolate(order);     // Chocolate wraps Latte
order = new Caramel(order);       // Caramel wraps Chocolate
order = new WhippedCream(order);  // WhippedCream wraps Caramel
```
4. The UI calls `order.getDescription()` and `order.getCost()`.
5. Each call travels through the layers. `WhippedCream.getCost()` asks `Caramel`, which asks `Chocolate`, which asks `Latte`. Then each layer adds its price on the way back:
   `5.00 + 1.00 + 1.50 + 1.00 = 8.50`
6. The description is built the same way: `Latte, Chocolate, Caramel, Whipped Cream`.
7. When a topping is removed, the object is rebuilt without it and the screen updates.

## 9. Advantages of Using the Decorator Pattern
- **No class explosion:** 4 coffees + 4 toppings need 8 classes, not dozens.
- **Easy to extend:** a new topping is one new small class. Existing code is not changed.
- **Flexible:** toppings can be combined in any way at run time.
- **Single responsibility:** each class does one small job.
- **Open/Closed Principle:** classes are open for extension but closed for modification.

## 10. Conclusion
CoffeeCraft shows that the Decorator Pattern is a clean way to add features to objects without changing their classes. The prices and descriptions on the website are produced by the decorator objects themselves, so the pattern is part of how the program really works.

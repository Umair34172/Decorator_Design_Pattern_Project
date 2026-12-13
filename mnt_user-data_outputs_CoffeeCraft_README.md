# CoffeeCraft ☕
A coffee shop ordering and customization web app that demonstrates the **Decorator Design Pattern** with JavaScript ES6 classes.

Built with HTML5, CSS3 and vanilla JavaScript only. No frameworks, no backend, no database.

## How to run
1. Unzip / copy the `CoffeeCraft` folder to your computer.
2. Double-click `index.html` (or right-click, then Open with, then your browser).
3. That's it. An internet connection is only needed for the photos and Google Fonts. Without it the app still works and shows placeholders.

## Folder structure
```
CoffeeCraft/
├── index.html          Page structure (all sections)
├── css/style.css       All styling and responsive rules
├── js/coffee.js        Coffee base class + Espresso, Cappuccino, Latte, Mocha
├── js/decorators.js    CoffeeDecorator + ExtraMilk, Chocolate, Caramel, WhippedCream
├── js/app.js           UI logic (menu, customize, summary, confirmation)
├── images/README.md    Notes on using local images
├── README.md
└── PROJECT_DOCUMENTATION.md
```
The scripts must load in this order (already set in `index.html`): `coffee.js`, then `decorators.js`, then `app.js`.

## The Decorator Pattern in this project
```js
let order = new Latte();
order = new Chocolate(order);
order = new Caramel(order);
order = new WhippedCream(order);
order.getDescription(); // "Latte, Chocolate, Caramel, Whipped Cream"
order.getCost();        // 8.5  ($8.50)
```
In the UI, every time a topping is added or removed, `buildOrder()` in `app.js` creates the base coffee and wraps it once per selected topping. The description and total price on screen come only from `getDescription()` and `getCost()`.

## Quick test in the browser console
Open `index.html`, press F12, open Console and paste the example above. You should see `8.5`.

## Work distribution
**Member 1: Design and structure**
- HTML structure
- CSS styling
- Homepage and coffee menu

**Member 2: Decorator Pattern**
- Coffee base class and concrete coffee classes
- Decorator base class and concrete decorator classes
- Decorator Design Pattern implementation

**Member 3: Integration and testing**
- JavaScript UI integration
- Live price calculation
- Order summary and order confirmation
- Testing

## Test checklist
| Test | Expected |
|---|---|
| Latte + Chocolate + Caramel + Whipped Cream | $8.50 |
| Espresso only | $3.00 |
| Mocha + Extra Milk | $6.00 |
| Click Add on a topping, then Remove | Price goes up, then back down |
| Remove a topping from the summary (×) | Summary and total update |
| Clear Order | Returns to the "choose a coffee" state |
| Place Order | Receipt with order number and final amount |
| Back to Menu | Closes receipt, resets order, scrolls to Menu |
| Resize to phone width | Layout stacks, nothing overflows |

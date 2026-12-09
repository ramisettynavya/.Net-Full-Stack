"use strict";
class Amazon {
    order() {
        console.log("user ordered a product");
    }
}
class User {
    static buy(a1) {
        a1.order();
    }
}
class Clotes extends Amazon {
    order() {
        console.log("user ordered clothes");
    }
}
class Grocery extends Amazon {
    order() {
        console.log("user ordered grocery");
    }
}
class Footwear extends Amazon {
    order() {
        console.log("user ordered footwear");
    }
}
let f1 = new Footwear();
User.buy(f1);

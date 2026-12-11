var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
function validate(target, propertyKey) {
    let value;
    Object.defineProperty(target, propertyKey, {
        configurable: true,
        enumerable: true,
        get: function () {
            console.log(value);
            return value;
        },
        set: function (newValue) {
            if (propertyKey === "username") {
                if (newValue.trim() === "") {
                    throw new Error("username can't be empty");
                }
            }
            else if (propertyKey === "password") {
                if (newValue.trim() === "") {
                    throw new Error("password can't be empty");
                }
            }
        }
    });
}
export class User {
    constructor() {
        this.username = "user@";
        this.password = "123@ ";
    }
    login() {
        console.log("login successful");
    }
}
__decorate([
    validate
], User.prototype, "username", void 0);
__decorate([
    validate
], User.prototype, "password", void 0);
//# sourceMappingURL=login.js.map
export abstract class User {
    abstract userId: string;
    abstract name: string;
    abstract email: string;

    abstract displayRole(): void;

    login(): void {
        console.log(`${this.name} logged in successfully`);
    }
}
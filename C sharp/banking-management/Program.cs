System.Console.WriteLine("Banking Management!");

System.Console.WriteLine("===== BANKING MANAGEMENT SYSTEM =====");

System.Console.Write("Enter Account Holder Name: ");
string name = System.Console.ReadLine();

System.Console.Write("Enter Account Number: ");
long number = long.Parse(System.Console.ReadLine());

System.Console.Write("Enter Initial Balance: ");
decimal amount = decimal.Parse(System.Console.ReadLine());

System.Console.Write("Enter Account Type: ");
string type = System.Console.ReadLine();

System.Console.Write("Enter Age: ");
int age = int.Parse(System.Console.ReadLine());

System.Console.Write("Enter Gender (M/F): ");
char gender = Convert.ToChar(System.Console.ReadLine());

BankingManagment.BankAccount account1 = new BankingManagment.BankAccount();

account1.CreateAccount(number, name, amount, type, age, gender);

namespace BankingManagment
{
    public class BankAccount
    {
        long accountNumber;
        string accountHolderName;
        decimal balance;
        string accountType;
        int age;
        char gender;
        bool isActive;

        public static string bankName;
        static int totalAccounts;
        static int totalTransactions;

        public const decimal MINIMUM_BALANCE = 500;
        public const decimal MAXIMUM_WITHDRAWAL = 25000;

        public readonly System.DateTime accountCreatedDate =
            new System.DateTime(2026, 12, 23);

        public void CreateAccount(long number, string name, decimal amount,
            string type, int customerAge, char customerGender)
        {
            accountNumber = number;
            accountHolderName = name;
            balance = amount;
            accountType = type;
            age = customerAge;
            gender = customerGender;
            isActive = true;

            totalAccounts++;

            System.Console.WriteLine("Account Created Successfully!");

            System.Console.WriteLine("Account Number: " + accountNumber);
            System.Console.WriteLine("Account Holder: " + accountHolderName);
            System.Console.WriteLine("Balance: " + balance);
            System.Console.WriteLine("Account Type: " + accountType);
            System.Console.WriteLine("Age: " + age);
            System.Console.WriteLine("Gender: " + gender);
            System.Console.WriteLine("Active: " + isActive);

            switch (accountType.ToLower())
            {
                case "savings":
                    System.Console.WriteLine("Savings Account");
                    break;

                case "current":
                    System.Console.WriteLine("Current Account");
                    break;

                case "salary":
                    System.Console.WriteLine("Salary Account");
                    break;

                default:
                    System.Console.WriteLine("Invalid Account Type");
                    break;
            }
        }

        public static void StatVar(string bname)
        {
            bankName = bname;
            System.Console.WriteLine("Bank Name: " + bankName);
        }
    }
}
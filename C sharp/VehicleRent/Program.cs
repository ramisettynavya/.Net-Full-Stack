using System;
using System.Collections.Generic;

class Program
{
    static List<Vehicle> vehicles = new List<Vehicle>();
    static List<Customer> customers = new List<Customer>();
    static List<Rental> rentals = new List<Rental>();
    static RentalService service = new RentalService();
    static int nextBookingId = 1001;

    static int ReadInt(string message)
    {
        int value;
        Console.Write(message);
        while (!int.TryParse(Console.ReadLine(), out value))
            Console.Write("Enter a valid number: ");
        return value;
    }

    static decimal ReadDecimal(string message)
    {
        decimal value;
        Console.Write(message);
        while (!decimal.TryParse(Console.ReadLine(), out value))
            Console.Write("Enter a valid amount: ");
        return value;
    }

    static void Main()
    {
        vehicles.Add(new Car(101, "Hyundai Creta", 1500, 5, "Petrol", true));
        vehicles.Add(new Car(102, "Maruti Swift", 1200, 5, "Petrol", false));
        vehicles.Add(new Bike(201, "Royal Enfield", 500, 350, true, 35));
        vehicles.Add(new Bike(202, "Honda Activa", 300, 110, true, 45));
        vehicles.Add(new Truck(301, "Tata Truck", 3000, 10, 6, 12));
        vehicles.Add(new Truck(302, "Ashok Leyland", 3500, 12, 10, 15));

        DemonstrateConcepts();

        int choice;
        do
        {
            Console.WriteLine("\n===== VEHICLE RENTAL MANAGEMENT =====");
            Console.WriteLine("1. Add Vehicle");
            Console.WriteLine("2. Display All Vehicles");
            Console.WriteLine("3. Display Available Vehicles");
            Console.WriteLine("4. Register Customer");
            Console.WriteLine("5. Search Vehicle");
            Console.WriteLine("6. Book Vehicle");
            Console.WriteLine("7. Return Vehicle");
            Console.WriteLine("8. Calculate Rental Bill");
            Console.WriteLine("9. Display Booking History");
            Console.WriteLine("10. Display Company Statistics");
            Console.WriteLine("11. Exit");
            choice = ReadInt("Enter your choice: ");

            switch (choice)
            {
                case 1: AddVehicle(); break;
                case 2: DisplayVehicles(false); break;
                case 3: DisplayVehicles(true); break;
                case 4: RegisterCustomer(); break;
                case 5: SearchVehicle(); break;
                case 6: BookVehicle(); break;
                case 7: ReturnVehicle(); break;
                case 8: CalculateBill(); break;
                case 9:
                    foreach (Rental rental in rentals) rental.Display();
                    if (rentals.Count == 0) Console.WriteLine("No bookings yet.");
                    break;
                case 10:
                    Vehicle.DisplayCompanyDetails();
                    Vehicle.DisplayStatistics();
                    break;
                case 11: Console.WriteLine("Thank you!"); break;
                default: Console.WriteLine("Invalid choice."); break;
            }
        } while (choice != 11);
    }

    static void AddVehicle()
    {
        Console.WriteLine("1. Car  2. Bike  3. Truck");
        int type = ReadInt("Choose vehicle type: ");
        int id = ReadInt("Vehicle ID: ");
        Console.Write("Vehicle name: ");
        string name = Console.ReadLine();
        decimal price = ReadDecimal("Rental price per day: ");

        if (type == 1)
        {
            int seats = ReadInt("Number of seats: ");
            Console.Write("Fuel type: ");
            string fuel = Console.ReadLine();
            Console.Write("AC available (yes/no): ");
            bool ac = Console.ReadLine().ToLower() == "yes";
            vehicles.Add(new Car(id, name, price, seats, fuel, ac));
        }
        else if (type == 2)
        {
            int engine = ReadInt("Engine capacity: ");
            Console.Write("Helmet available (yes/no): ");
            bool helmet = Console.ReadLine().ToLower() == "yes";
            decimal mileage = ReadDecimal("Mileage: ");
            vehicles.Add(new Bike(id, name, price, engine, helmet, mileage));
        }
        else if (type == 3)
        {
            decimal capacity = ReadDecimal("Loading capacity: ");
            int wheels = ReadInt("Number of wheels: ");
            decimal load = ReadDecimal("Maximum load: ");
            vehicles.Add(new Truck(id, name, price, capacity, wheels, load));
        }
        else Console.WriteLine("Invalid vehicle type.");
    }

    static void DisplayVehicles(bool onlyAvailable)
    {
        foreach (Vehicle vehicle in vehicles)
        {
            if (!onlyAvailable || vehicle.IsAvailable)
            {
                vehicle.DisplayVehicleDetails();
                Console.WriteLine("-------------------------");
            }
        }
    }

    static void RegisterCustomer()
    {
        Console.Write("Customer name: ");
        string name = Console.ReadLine();
        Console.Write("Email: ");
        string email = Console.ReadLine();
        Console.Write("Phone number: ");
        string phone = Console.ReadLine();
        int age = ReadInt("Age: ");
        Console.Write("City: ");
        string city = Console.ReadLine();

        Customer customer = Customer.RegisterCustomer(name, email, phone, age, city);
        customers.Add(customer);
        customer.Display();
    }

    static void SearchVehicle()
    {
        Console.WriteLine("1. Search by ID  2. Search by name  3. Search by maximum price");
        int option = ReadInt("Choose: ");
        if (option == 1)
        {
            int id = ReadInt("Vehicle ID: ");
            RentalService.SearchVehicle(id);
            foreach (Vehicle v in vehicles) if (v.VehicleId == id) v.DisplayVehicleDetails();
        }
        else if (option == 2)
        {
            Console.Write("Vehicle name: ");
            string name = Console.ReadLine();
            RentalService.SearchVehicle(name);
            foreach (Vehicle v in vehicles) if (v.VehicleName.ToLower().Contains(name.ToLower())) v.DisplayVehicleDetails();
        }
        else if (option == 3)
        {
            decimal price = ReadDecimal("Maximum price: ");
            RentalService.SearchVehicle(price);
            foreach (Vehicle v in vehicles) if (v.RentalPricePerDay <= price) v.DisplayVehicleDetails();
        }
    }

    static void BookVehicle()
    {
        int id = ReadInt("Vehicle ID: ");
        Vehicle vehicle = vehicles.Find(v => v.VehicleId == id);
        if (vehicle == null || !vehicle.IsAvailable)
        {
            Console.WriteLine("Vehicle not found or not available.");
            return;
        }

        Console.Write("Customer name: ");
        string customer = Console.ReadLine();
        int days = ReadInt("Rental days (1-30): ");
        if (!Vehicle.ValidateRentalDays(days))
        {
            Console.WriteLine("Invalid rental duration.");
            return;
        }

        Console.Write("Insurance required (yes/no): ");
        bool insurance = Console.ReadLine().ToLower() == "yes";
        decimal discount = ReadDecimal("Discount percentage (0 if none): ");

        vehicle.BookVehicle(vehicleId: id, customerName: customer, rentalDays: days,
            insuranceRequired: insurance, discountPercentage: discount);

        decimal baseAmount = vehicle.CalculateRental(days);
        decimal extraInsurance = insurance ? 500 : 0;
        decimal subtotal = baseAmount + extraInsurance;
        decimal discountAmount = subtotal * discount / 100;
        decimal taxable = subtotal - discountAmount;
        decimal gst = Vehicle.CalculateGST(taxable);
        decimal finalAmount = taxable + gst;

        vehicle.RentVehicle();
        Vehicle.totalBookings++;
        Vehicle.totalRevenue += finalAmount;
        rentals.Add(new Rental(nextBookingId++, customer, vehicle.VehicleName, days, finalAmount));

        Console.WriteLine("\n===== RENTAL INVOICE =====");
        Console.WriteLine($"Base rental including vehicle charge: Rs.{baseAmount}");
        Console.WriteLine($"Insurance: Rs.{extraInsurance}");
        Console.WriteLine($"Discount: Rs.{discountAmount}");
        Console.WriteLine($"GST: Rs.{gst}");
        Console.WriteLine($"Final amount: Rs.{finalAmount}");
        Console.WriteLine("Vehicle Booked Successfully!");
    }

    static void ReturnVehicle()
    {
        int id = ReadInt("Enter vehicle ID to return: ");
        Vehicle vehicle = vehicles.Find(v => v.VehicleId == id);
        if (vehicle == null) Console.WriteLine("Vehicle not found.");
        else if (vehicle.IsAvailable) Console.WriteLine("This vehicle is already available.");
        else
        {
            vehicle.ReturnVehicle();
            Console.WriteLine("Vehicle returned successfully.");
        }
    }

    static void CalculateBill()
    {
        decimal price = ReadDecimal("Price per day: ");
        int days = ReadInt("Rental days: ");
        decimal discount = ReadDecimal("Discount percentage: ");
        Console.WriteLine("Bill: Rs." + service.CalculateBill(price, days, discount));
    }

    static void DemonstrateConcepts()
    {
        Console.WriteLine("\n===== CONCEPT DEMONSTRATIONS =====");

        byte b = 10; int i = b;
        long l = i; double d = i;
        char ch = 'A'; int charNumber = ch;
        Console.WriteLine($"Implicit: byte {b} -> int {i}, int -> long {l}, int -> double {d}, char -> int {charNumber}");

        double x = 12.8; int xi = (int)x;
        decimal money = 99.75m; int mi = (int)money;
        long big = 12345; int small = (int)big;
        int code = 66; char letter = (char)code;
        Console.WriteLine($"Explicit: {x} -> {xi}, {money} -> {mi}, {big} -> {small}, {code} -> {letter}");

        Vehicle carVehicle = new Car(901, "Demo Car", 1500, 5, "Petrol", true);
        Vehicle bikeVehicle = new Bike(902, "Demo Bike", 500, 150, true, 40);
        Vehicle truckVehicle = new Truck(903, "Demo Truck", 3000, 10, 6, 12);

        Console.WriteLine("Upcasting and runtime polymorphism:");
        Console.WriteLine("Car total: " + carVehicle.CalculateRental(2));
        Console.WriteLine("Bike total: " + bikeVehicle.CalculateRental(2));
        Console.WriteLine("Truck total: " + truckVehicle.CalculateRental(2));

        if (carVehicle is Car car) Console.WriteLine("Downcast Car seats: " + car.NumberOfSeats);
        if (bikeVehicle is Bike bike) Console.WriteLine("Downcast Bike engine: " + bike.EngineCapacity);
        if (truckVehicle is Truck truck) Console.WriteLine("Downcast Truck capacity: " + truck.LoadingCapacity);

        decimal baseAmount, gst, finalAmount;
        Vehicle.CalculateRentalBill(1000, 5, out baseAmount, out gst, out finalAmount);
        Console.WriteLine($"out parameter bill: Base {baseAmount}, GST {gst}, Final {finalAmount}");

        decimal rent = 1500;
        Vehicle.DisplayRentalPrice(in rent);

        Console.WriteLine("params charges: " +
            Vehicle.CalculateTotalAdditionalCharges() + ", " +
            Vehicle.CalculateTotalAdditionalCharges(100, 500) + ", " +
            Vehicle.CalculateTotalAdditionalCharges(100, 500, 200) + ", " +
            Vehicle.CalculateTotalAdditionalCharges(100, 200, 300, 400, 500));

        Customer.RegisterCustomer(customerName: "Ravi", email: "ravi@mail.com",
            phoneNumber: "9876543210", age: 25, city: "Vijayawada");
        Customer.RegisterCustomer(city: "Guntur", age: 22, phoneNumber: "9999999999",
            email: "anu@mail.com", customerName: "Anu");

        service.DisplayBooking(1001, "Ravi");
        service.DisplayBooking("Anu", 1002);
        Console.WriteLine("Overloaded bills: " + service.CalculateBill(1000) + ", " +
            service.CalculateBill(1000, 2) + ", " + service.CalculateBill(1000, 2, 10));

        Vehicle sample = new Vehicle(990, "Sample Vehicle", 700);
        Vehicle copied = new Vehicle(sample);
        Console.WriteLine("Copy object ID: " + copied.VehicleId);

        RentalConfiguration config = RentalConfiguration.CreateConfiguration();
        Console.WriteLine("Default insurance charge: " + config.DefaultInsuranceCharge);

        sample.CustomerPin = "1234";
        sample.BookVehicle(990, "Sample Customer");
        sample.BookVehicle(990, "Sample Customer", rentalDays: 3, insuranceRequired: true);

        Console.WriteLine("Instance field example: " + carVehicle.VehicleName + " and " + bikeVehicle.VehicleName);
        Console.WriteLine("Static shared company: " + Vehicle.companyName);
    }
}

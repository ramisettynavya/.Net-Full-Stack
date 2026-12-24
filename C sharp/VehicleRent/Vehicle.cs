using System;

public class Vehicle
{
    protected int vehicleId;
    protected string vehicleName;
    protected string registrationNumber;
    protected bool isAvailable;
    private decimal rentalPricePerDay;
    private string customerPin;

    public static string companyName;
    public static int totalVehicles;
    public static int totalBookings;
    public static decimal totalRevenue;

    public const decimal GST_RATE = 18;
    public const int MAX_RENTAL_DAYS = 30;

    public readonly DateTime registrationDate;

    public int VehicleId { get; private set; }
    public string VehicleName { get; set; }
    public string VehicleColor { get; set; }
    public string RegistrationNumber { get; init; }
    public int RentalDays { get; set; }

    public decimal RentalPricePerDay
    {
        get { return rentalPricePerDay; }
        set
        {
            if (value > 0)
                rentalPricePerDay = value;
            else
                Console.WriteLine("Rental price must be greater than zero.");
        }
    }

    public string CustomerPin
    {
        set
        {
            if (value != null && value.Length == 4 && int.TryParse(value, out _))
                customerPin = value;
            else
                Console.WriteLine("PIN must contain exactly four digits.");
        }
    }

    public decimal TotalRentalAmount => RentalPricePerDay * RentalDays;
    public decimal GSTAmount => TotalRentalAmount * GST_RATE / 100;

    static Vehicle()
    {
        companyName = "ABC Vehicle Rentals";
        totalVehicles = 0;
        totalBookings = 0;
        totalRevenue = 0;
        Console.WriteLine("Vehicle static constructor executed.");
    }

    public Vehicle() : this(0, "Unknown", 500)
    {
        Console.WriteLine("Parameterless constructor executed.");
    }

    public Vehicle(int vehicleId, string vehicleName) : this(vehicleId, vehicleName, 500)
    {
        Console.WriteLine("Two-parameter constructor executed.");
    }

    public Vehicle(int vehicleId, string vehicleName, decimal rentalPricePerDay)
    {
        this.vehicleId = vehicleId;
        this.vehicleName = vehicleName;
        VehicleId = vehicleId;
        VehicleName = vehicleName;
        RentalPricePerDay = rentalPricePerDay;
        isAvailable = true;
        registrationDate = DateTime.Now;
        RegistrationNumber = "NOT-SET";
        totalVehicles++;
        Console.WriteLine("Three-parameter constructor executed.");
    }

    public Vehicle(Vehicle oldVehicle) : this(totalVehicles + 100, oldVehicle.vehicleName + " Copy", oldVehicle.RentalPricePerDay)
    {
        VehicleColor = oldVehicle.VehicleColor;
        RegistrationNumber = "COPY" + VehicleId;
        Console.WriteLine("Copy constructor executed.");
    }

    public bool IsAvailable { get { return isAvailable; } }

    public virtual decimal CalculateRental(int days)
    {
        return RentalPricePerDay * days;
    }

    public virtual void DisplayVehicleDetails()
    {
        Console.WriteLine($"ID: {VehicleId}, Name: {VehicleName}, Registration: {RegistrationNumber}, Price/Day: Rs.{RentalPricePerDay}, Available: {isAvailable}, Registered: {registrationDate:d}");
    }

    public void RentVehicle() { isAvailable = false; }
    public void ReturnVehicle() { isAvailable = true; }
    public decimal CalculateRentalAmount(int days) { return CalculateRental(days); }

    public void UpdateRentalPrice(decimal price)
    {
        RentalPricePerDay = price;
    }

    public static void DisplayCompanyDetails()
    {
        Console.WriteLine("Company: " + companyName);
        Console.WriteLine("GST Rate: " + GST_RATE + "%");
    }

    public static void DisplayStatistics()
    {
        Console.WriteLine($"Total Vehicles: {totalVehicles}");
        Console.WriteLine($"Total Bookings: {totalBookings}");
        Console.WriteLine($"Total Revenue: Rs.{totalRevenue}");
    }

    public static decimal CalculateGST(decimal amount) { return amount * GST_RATE / 100; }
    public static bool ValidateRentalDays(int days) { return days >= 1 && days <= MAX_RENTAL_DAYS; }

    public static void CalculateRentalBill(decimal price, int days, out decimal baseAmount, out decimal gst, out decimal finalAmount)
    {
        baseAmount = price * days;
        gst = CalculateGST(baseAmount);
        finalAmount = baseAmount + gst;
    }

    public static void DisplayRentalPrice(in decimal price)
    {
        Console.WriteLine("Rental price: Rs." + price);
        // An in parameter cannot be reassigned.
    }

    public static decimal CalculateTotalAdditionalCharges(params decimal[] charges)
    {
        decimal total = 0;
        foreach (decimal charge in charges) total += charge;
        return total;
    }

    public void BookVehicle(int vehicleId, string customerName, int rentalDays = 1,
        bool insuranceRequired = false, decimal discountPercentage = 0)
    {
        Console.WriteLine($"Booking request: Vehicle {vehicleId}, Customer {customerName}, Days {rentalDays}, Insurance {insuranceRequired}, Discount {discountPercentage}%");
    }
}

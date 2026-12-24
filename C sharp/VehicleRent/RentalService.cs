public class RentalService
{
    public decimal CalculateBill(decimal price) { return price + Vehicle.CalculateGST(price); }
    public decimal CalculateBill(decimal price, int days) { return price * days + Vehicle.CalculateGST(price * days); }
    public decimal CalculateBill(decimal price, int days, decimal discount)
    {
        decimal amount = price * days;
        amount -= amount * discount / 100;
        return amount + Vehicle.CalculateGST(amount);
    }

    public static void SearchVehicle(int vehicleId) { Console.WriteLine("Searching by ID: " + vehicleId); }
    public static void SearchVehicle(string vehicleName) { Console.WriteLine("Searching by name: " + vehicleName); }
    public static void SearchVehicle(decimal maximumRentalPrice) { Console.WriteLine("Searching below Rs." + maximumRentalPrice); }

    public void DisplayBooking(int bookingId, string customerName)
    {
        Console.WriteLine($"Booking ID: {bookingId}, Customer: {customerName}");
    }

    public void DisplayBooking(string customerName, int bookingId)
    {
        Console.WriteLine($"Customer: {customerName}, Booking ID: {bookingId}");
    }
}

public class Rental
{
    public int BookingId { get; set; }
    public string CustomerName { get; set; }
    public string VehicleName { get; set; }
    public int RentalDays { get; set; }
    public decimal FinalAmount { get; set; }

    public Rental(int bookingId, string customerName, string vehicleName, int days, decimal amount)
    {
        BookingId = bookingId;
        CustomerName = customerName;
        VehicleName = vehicleName;
        RentalDays = days;
        FinalAmount = amount;
    }

    public void Display()
    {
        Console.WriteLine($"Booking {BookingId}: {CustomerName} rented {VehicleName} for {RentalDays} day(s). Total: Rs.{FinalAmount}");
    }
}

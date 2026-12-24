public class Car : Vehicle
{
    public int NumberOfSeats { get; set; }
    public string FuelType { get; set; }
    public bool IsACAvailable { get; set; }

    public Car(int id, string name, decimal price, int seats, string fuel, bool ac)
        : base(id, name, price)
    {
        NumberOfSeats = seats;
        FuelType = fuel;
        IsACAvailable = ac;
        RegistrationNumber = "CAR" + id;
    }

    public override decimal CalculateRental(int days)
    {
        return base.CalculateRental(days) + 500;
    }

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();
        Console.WriteLine($"Type: Car, Seats: {NumberOfSeats}, Fuel: {FuelType}, AC: {IsACAvailable}");
    }
}

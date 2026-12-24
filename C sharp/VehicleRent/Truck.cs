public class Truck : Vehicle
{
    public decimal LoadingCapacity { get; set; }
    public int NumberOfWheels { get; set; }
    public decimal MaximumLoad { get; set; }

    public Truck(int id, string name, decimal price, decimal capacity, int wheels, decimal maxLoad)
        : base(id, name, price)
    {
        LoadingCapacity = capacity;
        NumberOfWheels = wheels;
        MaximumLoad = maxLoad;
        RegistrationNumber = "TRUCK" + id;
    }

    public override decimal CalculateRental(int days)
    {
        return base.CalculateRental(days) + 1000;
    }

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();
        Console.WriteLine($"Type: Truck, Loading Capacity: {LoadingCapacity}, Wheels: {NumberOfWheels}, Maximum Load: {MaximumLoad}");
    }
}

public class Bike : Vehicle
{
    public int EngineCapacity { get; set; }
    public bool HelmetAvailable { get; set; }
    public decimal Mileage { get; set; }

    public Bike(int id, string name, decimal price, int engine, bool helmet, decimal mileage)
        : base(id, name, price)
    {
        EngineCapacity = engine;
        HelmetAvailable = helmet;
        Mileage = mileage;
        RegistrationNumber = "BIKE" + id;
    }

    public override decimal CalculateRental(int days)
    {
        return base.CalculateRental(days) + 100;
    }

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();
        Console.WriteLine($"Type: Bike, Engine: {EngineCapacity}cc, Helmet: {HelmetAvailable}, Mileage: {Mileage}");
    }
}

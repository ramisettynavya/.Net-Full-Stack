public class RentalConfiguration
{
    public decimal DefaultInsuranceCharge { get; private set; }

    private RentalConfiguration()
    {
        DefaultInsuranceCharge = 500;
    }

    public static RentalConfiguration CreateConfiguration()
    {
        return new RentalConfiguration();
    }
}

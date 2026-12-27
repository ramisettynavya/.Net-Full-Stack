using System;
using System.IO;

namespace CourierManagement.Interfaces
{
    public interface ITrackable
    {
        void TrackShipment();
        string GetCurrentLocation();
    }

    public interface IInsurable
    {
        decimal CalculateInsurance();
        void DisplayInsuranceDetails();
    }

    public interface IDeliverable
    {
        void DeliverShipment();
        void UpdateDeliveryStatus(string status);
    }

    public interface IMeasurable
    {
        double CalculateVolume();
    }
}

namespace CourierManagement.Exceptions
{
    public class InvalidWeightException : Exception
    {
        public InvalidWeightException(string message) : base(message) { }
    }

    public class ShipmentNotFoundException : Exception
    {
        public ShipmentNotFoundException(string message) : base(message) { }
    }

    public class InvalidDestinationException : Exception
    {
        public InvalidDestinationException(string message) : base(message) { }
    }

    public class DeliveryLimitExceededException : Exception
    {
        public DeliveryLimitExceededException(string message) : base(message) { }
    }
}

namespace CourierManagement.Models
{
    using CourierManagement.Interfaces;

    public record Customer(int CustomerId, string CustomerName, string Email,
                           string PhoneNumber, string Address);

    public record TrackingDetails(string TrackingId, string CurrentLocation,
                                  string DeliveryStatus, DateTime UpdatedDate);

    public struct PackageDimensions : IMeasurable
    {
        public double Length { get; set; }
        public double Width { get; set; }
        public double Height { get; set; }

        public PackageDimensions(double length, double width, double height)
        {
            Length = length;
            Width = width;
            Height = height;
        }

        public double CalculateVolume()
        {
            return Length * Width * Height;
        }

        public double CalculateVolumetricWeight()
        {
            return CalculateVolume() / 5000;
        }

        public void DisplayDimensions()
        {
            Console.WriteLine($"Length: {Length} cm, Width: {Width} cm, Height: {Height} cm");
            Console.WriteLine($"Volume: {CalculateVolume()} cm3");
            Console.WriteLine($"Volumetric Weight: {CalculateVolumetricWeight()} kg");
        }
    }

    public class Shipment
    {
        public string ShipmentId { get; set; }
        public string SenderName { get; set; }
        public string ReceiverName { get; set; }
        public string Source { get; set; }
        public string Destination { get; set; }
        public double Weight { get; set; }
        public DateTime BookingDate { get; set; }
        public string DeliveryStatus { get; set; }

        public Shipment(string id, string sender, string receiver, string source,
                        string destination, double weight)
        {
            ShipmentId = id;
            SenderName = sender;
            ReceiverName = receiver;
            Source = source;
            Destination = destination;
            Weight = weight;
            BookingDate = DateTime.Now;
            DeliveryStatus = "Booked";
        }

        public virtual decimal CalculateDeliveryCharge()
        {
            return (decimal)Weight * 50;
        }

        public virtual void DisplayShipmentDetails()
        {
            Console.WriteLine($"\nID: {ShipmentId}");
            Console.WriteLine($"Sender: {SenderName}");
            Console.WriteLine($"Receiver: {ReceiverName}");
            Console.WriteLine($"Source: {Source}");
            Console.WriteLine($"Destination: {Destination}");
            Console.WriteLine($"Weight: {Weight} kg");
            Console.WriteLine($"Booking Date: {BookingDate}");
            Console.WriteLine($"Status: {DeliveryStatus}");
        }

        public virtual void UpdateDeliveryStatus(string status)
        {
            DeliveryStatus = status;
        }
    }

    public class DomesticShipment : Shipment
    {
        public double Distance { get; set; }
        public string State { get; set; }

        public DomesticShipment(string id, string sender, string receiver, string source,
            string destination, double weight, double distance, string state)
            : base(id, sender, receiver, source, destination, weight)
        {
            Distance = distance;
            State = state;
        }

        public override decimal CalculateDeliveryCharge()
        {
            return (decimal)Weight * 50;
        }

        public override void DisplayShipmentDetails()
        {
            base.DisplayShipmentDetails();
            Console.WriteLine($"Distance: {Distance} km");
            Console.WriteLine($"State: {State}");
            Console.WriteLine($"Type: Domestic");
        }
    }

    public class ExpressShipment : DomesticShipment, ITrackable, IDeliverable
    {
        public string PriorityLevel { get; set; }
        public int ExpectedDeliveryHours { get; set; }

        public ExpressShipment(string id, string sender, string receiver, string source,
            string destination, double weight, double distance, string state,
            string priority, int hours)
            : base(id, sender, receiver, source, destination, weight, distance, state)
        {
            PriorityLevel = priority;
            ExpectedDeliveryHours = hours;
        }

        public override decimal CalculateDeliveryCharge()
        {
            return base.CalculateDeliveryCharge() + 200;
        }

        public override void DisplayShipmentDetails()
        {
            base.DisplayShipmentDetails();
            Console.WriteLine($"Priority: {PriorityLevel}");
            Console.WriteLine($"Expected Delivery: {ExpectedDeliveryHours} hours");
            Console.WriteLine("Type: Express");
        }

        public void TrackShipment()
        {
            Console.WriteLine($"Tracking {ShipmentId}: {DeliveryStatus}");
        }

        public string GetCurrentLocation()
        {
            return Destination;
        }

        public void DeliverShipment()
        {
            UpdateDeliveryStatus("Delivered");
        }

        public void UpdateDeliveryStatus(string status)
        {
            base.UpdateDeliveryStatus(status);
        }
    }

    public class InternationalShipment : Shipment, ITrackable, IInsurable, IDeliverable
    {
        public string DestinationCountry { get; set; }
        public decimal CustomsCharge { get; set; }
        public decimal InternationalShippingCharge { get; set; }

        public InternationalShipment(string id, string sender, string receiver, string source,
            string destination, double weight, string country, decimal customs, decimal shipping)
            : base(id, sender, receiver, source, destination, weight)
        {
            DestinationCountry = country;
            CustomsCharge = customs;
            InternationalShippingCharge = shipping;
        }

        public override decimal CalculateDeliveryCharge()
        {
            return (decimal)Weight * 500 + CustomsCharge + InternationalShippingCharge;
        }

        public override void DisplayShipmentDetails()
        {
            base.DisplayShipmentDetails();
            Console.WriteLine($"Country: {DestinationCountry}");
            Console.WriteLine($"Customs Charge: Rs. {CustomsCharge}");
            Console.WriteLine($"International Shipping: Rs. {InternationalShippingCharge}");
            Console.WriteLine("Type: International");
        }

        public void TrackShipment()
        {
            Console.WriteLine($"Tracking {ShipmentId}: {DeliveryStatus}");
        }

        public string GetCurrentLocation()
        {
            return DestinationCountry;
        }

        public decimal CalculateInsurance()
        {
            return (decimal)Weight * 10;
        }

        public void DisplayInsuranceDetails()
        {
            Console.WriteLine($"Insurance Charge: Rs. {CalculateInsurance()}");
        }

        public void DeliverShipment()
        {
            UpdateDeliveryStatus("Delivered");
        }

        public void UpdateDeliveryStatus(string status)
        {
            base.UpdateDeliveryStatus(status);
        }
    }
}

namespace CourierManagement.Services
{
    using CourierManagement.Models;
    using CourierManagement.Exceptions;
    using CourierManagement.Interfaces;

    public class ShipmentService
    {
        private Shipment[] shipments = new Shipment[100];
        private Customer[] customers = new Customer[100];
        private TrackingDetails[] tracking = new TrackingDetails[100];
        private int shipmentCount = 0;
        private int customerCount = 0;

        public decimal CalculateCharge(double weight)
        {
            return (decimal)weight * 50;
        }

        public decimal CalculateCharge(double weight, double distance)
        {
            return (decimal)(weight * 50 + distance * 2);
        }

        public decimal CalculateCharge(double weight, double distance, decimal insuranceCharge)
        {
            return (decimal)(weight * 50 + distance * 2) + insuranceCharge;
        }

        public void RegisterCustomer()
        {
            Console.Write("Customer name: ");
            string name = Console.ReadLine() ?? "";
            Console.Write("Email: ");
            string email = Console.ReadLine() ?? "";
            Console.Write("Phone: ");
            string phone = Console.ReadLine() ?? "";
            Console.Write("Address: ");
            string address = Console.ReadLine() ?? "";

            customers[customerCount] = new Customer(customerCount + 1, name, email, phone, address);
            Console.WriteLine("Customer registered successfully. Customer ID: " + (customerCount + 1));
            customerCount++;
        }

        private void ValidateShipment(string source, string destination, double weight)
        {
            if (weight <= 0 || weight > 50)
                throw new InvalidWeightException("Package weight must be greater than 0 and not exceed 50 kg.");

            if (string.IsNullOrWhiteSpace(destination) ||
                source.Trim().Equals(destination.Trim(), StringComparison.OrdinalIgnoreCase))
                throw new InvalidDestinationException("Please provide a valid shipment destination.");

            if (shipmentCount >= 20)
                throw new DeliveryLimitExceededException("Daily shipment booking limit exceeded.");
        }

        public void BookShipment(int type)
        {
            try
            {
                Console.Write("Sender name: ");
                string sender = Console.ReadLine() ?? "";
                Console.Write("Receiver name: ");
                string receiver = Console.ReadLine() ?? "";
                Console.Write("Source: ");
                string source = Console.ReadLine() ?? "";
                Console.Write("Destination: ");
                string destination = Console.ReadLine() ?? "";
                Console.Write("Weight in kg: ");
                double weight = double.Parse(Console.ReadLine() ?? "");

                ValidateShipment(source, destination, weight);

                string id = "SH" + (1001 + shipmentCount);
                Shipment shipment;

                if (type == 1)
                {
                    Console.Write("Distance in km: ");
                    double distance = double.Parse(Console.ReadLine() ?? "0");
                    Console.Write("State: ");
                    string state = Console.ReadLine() ?? "";
                    shipment = new DomesticShipment(id, sender, receiver, source,
                        destination, weight, distance, state);
                }
                else if (type == 2)
                {
                    Console.Write("Destination country: ");
                    string country = Console.ReadLine() ?? "";
                    Console.Write("Customs charge: ");
                    decimal customs = decimal.Parse(Console.ReadLine() ?? "0");
                    shipment = new InternationalShipment(id, sender, receiver, source,
                        destination, weight, country, customs, 500);
                }
                else
                {
                    Console.Write("Distance in km: ");
                    double distance = double.Parse(Console.ReadLine() ?? "0");
                    Console.Write("State: ");
                    string state = Console.ReadLine() ?? "";
                    shipment = new ExpressShipment(id, sender, receiver, source,
                        destination, weight, distance, state, "High", 24);
                }

                shipments[shipmentCount] = shipment;
                tracking[shipmentCount] = new TrackingDetails(id, source, "Booked", DateTime.Now);
                shipmentCount++;

                decimal delivery = shipment.CalculateDeliveryCharge();
                decimal insurance = type == 2 ? ((InternationalShipment)shipment).CalculateInsurance() : 100;
                decimal customsCharge = type == 2 ? ((InternationalShipment)shipment).CustomsCharge : 0;
                var bill = CalculateShipmentBill(delivery, insurance, customsCharge);

                Console.WriteLine("\n===== SHIPMENT BOOKING DETAILS =====");
                shipment.DisplayShipmentDetails();
                Console.WriteLine("\n===== SHIPMENT INVOICE =====");
                Console.WriteLine($"Delivery Charge: Rs. {delivery}");
                Console.WriteLine($"Insurance Charge: Rs. {insurance}");
                Console.WriteLine($"Customs Charge: Rs. {customsCharge}");
                Console.WriteLine($"Subtotal: Rs. {bill.Subtotal}");
                Console.WriteLine($"GST (18%): Rs. {bill.GSTAmount}");
                Console.WriteLine($"Final Amount: Rs. {bill.FinalAmount}");
                Console.WriteLine("Shipment Booked Successfully!");
            }
            catch (FormatException)
            {
                Console.WriteLine("Invalid input. Please enter numbers where required.");
            }
            catch (OverflowException)
            {
                Console.WriteLine("The entered number is too large.");
            }
            catch (InvalidWeightException ex)
            {
                Console.WriteLine("InvalidWeightException: " + ex.Message);
            }
            catch (InvalidDestinationException ex)
            {
                Console.WriteLine("InvalidDestinationException: " + ex.Message);
            }
            catch (DeliveryLimitExceededException ex)
            {
                Console.WriteLine("DeliveryLimitExceededException: " + ex.Message);
            }
            catch (ArgumentException ex) when (ex.Message.Length > 0)
            {
                Console.WriteLine("Invalid argument: " + ex.Message);
            }
            finally
            {
                Console.WriteLine("Booking operation completed.");
            }
        }

        public (decimal Subtotal, decimal GSTAmount, decimal FinalAmount)
            CalculateShipmentBill(decimal delivery, decimal insurance, decimal customs)
        {
            decimal subtotal = delivery + insurance + customs;
            decimal gst = subtotal * 0.18m;
            return (subtotal, gst, subtotal + gst);
        }

        public (int TotalShipments, int DeliveredShipments, int PendingShipments, int CancelledShipments)
            GetShipmentStatistics()
        {
            int delivered = 0, pending = 0, cancelled = 0;

            for (int i = 0; i < shipmentCount; i++)
            {
                if (shipments[i].DeliveryStatus == "Delivered") delivered++;
                else if (shipments[i].DeliveryStatus == "Cancelled") cancelled++;
                else pending++;
            }

            return (shipmentCount, delivered, pending, cancelled);
        }

        public void DisplayAllShipments()
        {
            if (shipmentCount == 0)
            {
                Console.WriteLine("No shipments available.");
                return;
            }

            for (int i = 0; i < shipmentCount; i++)
                shipments[i].DisplayShipmentDetails();
        }

        private int FindShipment(string id)
        {
            for (int i = 0; i < shipmentCount; i++)
                if (shipments[i].ShipmentId == id) return i;

            throw new ShipmentNotFoundException("Shipment not found. Please enter a valid shipment ID.");
        }

        public void TrackShipment()
        {
            try
            {
                Console.Write("Enter shipment ID: ");
                string id = Console.ReadLine() ?? "";
                int index = FindShipment(id);
                Console.WriteLine($"Shipment {id} is {shipments[index].DeliveryStatus}");
                Console.WriteLine($"Current location: {tracking[index].CurrentLocation}");

                if (shipments[index] is ITrackable trackable)
                    trackable.TrackShipment();
            }
            catch (ShipmentNotFoundException ex)
            {
                Console.WriteLine(ex.Message);
            }
        }

        public void UpdateStatus()
        {
            try
            {
                Console.Write("Enter shipment ID: ");
                int index = FindShipment(Console.ReadLine() ?? "");
                Console.Write("Enter status (In Transit/Out for Delivery/Delivered): ");
                string status = Console.ReadLine() ?? "Booked";
                shipments[index].UpdateDeliveryStatus(status);
                tracking[index] = tracking[index] with
                {
                    CurrentLocation = shipments[index].Destination,
                    DeliveryStatus = status,
                    UpdatedDate = DateTime.Now
                };
                Console.WriteLine("Status updated.");
            }
            catch (ShipmentNotFoundException ex)
            {
                Console.WriteLine(ex.Message);
            }
        }

        public void CancelShipment()
        {
            try
            {
                Console.Write("Enter shipment ID: ");
                int index = FindShipment(Console.ReadLine() ?? "");
                shipments[index].UpdateDeliveryStatus("Cancelled");
                Console.WriteLine("Shipment cancelled.");
            }
            catch (ShipmentNotFoundException ex)
            {
                Console.WriteLine(ex.Message);
            }
        }

        public void CalculateCharges()
        {
            Console.Write("Enter weight: ");
            double weight = double.Parse(Console.ReadLine() ?? "0");
            Console.Write("Enter distance: ");
            double distance = double.Parse(Console.ReadLine() ?? "0");

            Console.WriteLine("Charge 1: Rs. " + CalculateCharge(weight));
            Console.WriteLine("Charge 2: Rs. " + CalculateCharge(weight, distance));
            Console.WriteLine("Charge 3: Rs. " + CalculateCharge(weight, distance, 100));
        }

        public void PackageDetails()
        {
            Console.Write("Length: ");
            double length = double.Parse(Console.ReadLine() ?? "0");
            Console.Write("Width: ");
            double width = double.Parse(Console.ReadLine() ?? "0");
            Console.Write("Height: ");
            double height = double.Parse(Console.ReadLine() ?? "0");

            PackageDimensions dimensions = new PackageDimensions(length, width, height);
            PackageDimensions copied = dimensions;
            copied.Length = copied.Length + 10;

            Console.WriteLine("Original dimensions:");
            dimensions.DisplayDimensions();
            Console.WriteLine("Copied dimensions:");
            copied.DisplayDimensions();
        }

        public void Statistics()
        {
            var stats = GetShipmentStatistics();
            Console.WriteLine($"Total: {stats.TotalShipments}");
            Console.WriteLine($"Delivered: {stats.DeliveredShipments}");
            Console.WriteLine($"Pending: {stats.PendingShipments}");
            Console.WriteLine($"Cancelled: {stats.CancelledShipments}");

            var (total, delivered, pending, cancelled) = GetShipmentStatistics();
            Console.WriteLine($"Deconstructed values: {total}, {delivered}, {pending}, {cancelled}");
        }

        public void DemonstrateModernTypes()
        {
            Customer first = new Customer(1, "Ravi Kumar", "ravi@gmail.com", "9876543210", "Vijayawada");
            Customer second = new Customer(1, "Ravi Kumar", "ravi@gmail.com", "9876543210", "Vijayawada");
            Console.WriteLine(first);
            Console.WriteLine("Record Equality: " + (first == second));

            Customer updated = first with { Address = "Hyderabad" };
            Console.WriteLine("Original Address: " + first.Address);
            Console.WriteLine("Updated Address: " + updated.Address);

            dynamic value = 1001;
            DisplayTrackingInformation(value);
            value = "SH1001";
            DisplayTrackingInformation(value);
            value = new TrackingDetails("SH1001", "Vijayawada", "Booked", DateTime.Now);
            DisplayTrackingInformation(value);
            value = true;
            DisplayTrackingInformation(value);

            try
            {
                dynamic wrong = 10;
                Console.WriteLine(wrong.InvalidMember);
            }
            catch (Microsoft.CSharp.RuntimeBinder.RuntimeBinderException)
            {
                Console.WriteLine("Runtime binding error handled.");
            }

            Shipment emptyShipment = null!;
            try
            {
                Console.WriteLine(emptyShipment.ShipmentId);
            }
            catch (NullReferenceException)
            {
                Console.WriteLine("Null shipment reference handled.");
            }

            try
            {
                int[] values = { 1, 2 };
                Console.WriteLine(values[5]);
            }
            catch (IndexOutOfRangeException)
            {
                Console.WriteLine("Invalid array index handled.");
            }

            try
            {
                int zero = 0;
                Console.WriteLine(100 / zero);
            }
            catch (DivideByZeroException)
            {
                Console.WriteLine("Cannot divide by zero.");
            }

            try
            {
                File.ReadAllText("missing-report.txt");
            }
            catch (FileNotFoundException)
            {
                Console.WriteLine("Shipment report file not found.");
            }
            finally
            {
                Console.WriteLine("Exception demonstration completed.");
            }
        }

        public void DisplayTrackingInformation(dynamic information)
        {
            Console.WriteLine($"Tracking information: {information}");
            Console.WriteLine($"Runtime type: {information.GetType()}");
        }

        public void DemonstrateInterfaces()
        {
            ITrackable tracker = new ExpressShipment("DEMO1", "A", "B", "City A",
                "City B", 2, 100, "State", "High", 24);
            tracker.TrackShipment();
            Console.WriteLine("Location: " + tracker.GetCurrentLocation());

            IDeliverable deliverable = (IDeliverable)tracker;
            deliverable.DeliverShipment();
            Console.WriteLine("Interface reference demonstration completed.");
        }
    }
}

namespace CourierManagement.Utilities
{
    public static class InputHelper
    {
        public static int ReadChoice()
        {
            Console.Write("Enter your choice: ");
            return int.Parse(Console.ReadLine() ?? "0");
        }
    }
}

namespace CourierManagementSystem
{
    using CourierManagement.Services;
    using CourierManagement.Utilities;

    class Program
    {
        static void Main()
        {
            ShipmentService service = new ShipmentService();
            bool running = true;

            while (running)
            {
                Console.WriteLine("\n========================================");
                Console.WriteLine("       COURIER AND LOGISTICS SYSTEM");
                Console.WriteLine("========================================");
                Console.WriteLine("1. Register Customer");
                Console.WriteLine("2. Book Domestic Shipment");
                Console.WriteLine("3. Book International Shipment");
                Console.WriteLine("4. Book Express Shipment");
                Console.WriteLine("5. Display All Shipments");
                Console.WriteLine("6. Track Shipment");
                Console.WriteLine("7. Calculate Delivery Charges");
                Console.WriteLine("8. Calculate Package Dimensions");
                Console.WriteLine("9. Update Delivery Status");
                Console.WriteLine("10. Cancel Shipment");
                Console.WriteLine("11. Display Shipment Statistics");
                Console.WriteLine("12. Demonstrate Records, Dynamic and Exceptions");
                Console.WriteLine("13. Demonstrate Interfaces");
                Console.WriteLine("14. Exit");

                try
                {
                    int choice = InputHelper.ReadChoice();

                    switch (choice)
                    {
                        case 1:
                            service.RegisterCustomer();
                            break;
                        case 2:
                            service.BookShipment(1);
                            break;
                        case 3:
                            service.BookShipment(2);
                            break;
                        case 4:
                            service.BookShipment(3);
                            break;
                        case 5:
                            service.DisplayAllShipments();
                            break;
                        case 6:
                            service.TrackShipment();
                            break;
                        case 7:
                            service.CalculateCharges();
                            break;
                        case 8:
                            service.PackageDetails();
                            break;
                        case 9:
                            service.UpdateStatus();
                            break;
                        case 10:
                            service.CancelShipment();
                            break;
                        case 11:
                            service.Statistics();
                            break;
                        case 12:
                            service.DemonstrateModernTypes();
                            break;
                        case 13:
                            service.DemonstrateInterfaces();
                            break;
                        case 14:
                            running = false;
                            Console.WriteLine("Thank you!");
                            break;
                        default:
                            Console.WriteLine("Invalid choice. Try again.");
                            break;
                    }
                }
                catch (FormatException)
                {
                    Console.WriteLine("Please enter a valid number.");
                }
                catch (OverflowException)
                {
                    Console.WriteLine("Number is outside the allowed range.");
                }
                catch (Exception ex)
                {
                    Console.WriteLine("Error: " + ex.Message);
                }
            }
        }
    }
}

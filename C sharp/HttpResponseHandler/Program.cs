using HttpResponseHandler.Exceptions;
using HttpResponseHandler.Models;
using HttpResponseHandler.Services;

namespace HttpResponseHandler;

public static class Program
{
    private static readonly HttpResponseService Service = new();

    private static readonly int[] SupportedCodes =
    {
        200, 201, 202, 204,
        301, 302, 303, 304, 307, 308,
        400, 401, 403, 404, 405, 408, 409, 422, 429,
        500, 501, 502, 503, 504
    };

    public static void Main(string[] args)
    {
        // "dotnet run -- --test" runs every supported code once.
        if (args.Contains("--test"))
        {
            foreach (int code in SupportedCodes) Execute(code);
            Execute(418);   // unsupported code
            ShowStatistics();
            return;
        }

        while (true)
        {
            Console.WriteLine("\n======== HTTP RESPONSE HANDLING SYSTEM ========");
            Console.WriteLine("1. Simulate Successful Response");
            Console.WriteLine("2. Simulate Redirection Response");
            Console.WriteLine("3. Simulate Client-Side Error");
            Console.WriteLine("4. Simulate Server-Side Error");
            Console.WriteLine("5. Enter Custom HTTP Status Code");
            Console.WriteLine("6. Display Request History");
            Console.WriteLine("7. Display Response Statistics");
            Console.WriteLine("8. Exit");
            Console.Write("Enter your choice: ");

            string? choice = Console.ReadLine();
            if (choice is null) return;   // input stream closed

            switch (choice.Trim())
            {
                case "1": RunCategory(2); break;
                case "2": RunCategory(3); break;
                case "3": RunCategory(4); break;
                case "4": RunCategory(5); break;
                case "5": PromptAndExecute(SupportedCodes, restrict: false); break;
                case "6": ShowHistory(); break;
                case "7": ShowStatistics(); break;
                case "8": return;
                default: Console.WriteLine("Invalid choice. Enter 1 to 8."); break;
            }
        }
    }

    private static void RunCategory(int category)
    {
        int[] codes = SupportedCodes.Where(c => c / 100 == category).ToArray();
        Console.WriteLine($"\nAvailable status codes: {string.Join(", ", codes)}");
        PromptAndExecute(codes, restrict: true);
    }

    private static void PromptAndExecute(int[] codes, bool restrict)
    {
        Console.Write("Enter status code: ");
        if (!int.TryParse(Console.ReadLine(), out int code))
            Console.WriteLine("Please enter a numeric status code.");
        else if (restrict && !codes.Contains(code))
            Console.WriteLine("That code is not in this category.");
        else
            Execute(code);
    }

    private static void Execute(int statusCode)
    {
        try
        {
            ApiResponse response = Service.ProcessRequest(statusCode);
            Service.DisplayResponse(response, Service.BuildRequest(statusCode).Url);
        }
        // 1. Specific status codes, selected with filters
        catch (ClientErrorException ex) when (ex.StatusCode == 401)
        {
            ShowError("AUTHENTICATION ERROR", ex);
            Console.WriteLine("Action      : Log in and send a valid token.");
        }
        catch (ClientErrorException ex) when (ex.StatusCode == 429)
        {
            ShowError("RATE LIMIT ERROR", ex);
            Console.WriteLine("Action      : Wait before sending more requests.");
        }
        catch (ServerErrorException ex) when (ex.StatusCode == 503)
        {
            ShowError("SERVER-SIDE ERROR", ex);
            Console.WriteLine("Action      : Temporary failure. Retry later.");
        }
        catch (ServerErrorException ex) when (ex.StatusCode == 504)
        {
            ShowError("GATEWAY TIMEOUT", ex);
            Console.WriteLine("Action      : Upstream server is slow. Retry later.");
        }
        // 2. Category exceptions, then the general ones
        catch (RedirectionException ex)
        {
            ShowError("REDIRECTION RESPONSE", ex);
            Console.WriteLine($"Redirect URL: {ex.RedirectUrl}");
            Console.WriteLine($"HTTP Method : {ex.OriginalMethod} -> {ex.RedirectMethod}");
        }
        catch (ClientErrorException ex)
        {
            ShowError("CLIENT-SIDE ERROR", ex);
        }
        catch (ServerErrorException ex)
        {
            ShowError("SERVER-SIDE ERROR", ex);
        }
        catch (HttpResponseException ex)
        {
            ShowError("HTTP ERROR", ex);
        }
        catch (Exception ex)
        {
            Console.WriteLine($"\nError: {ex.Message}");
        }
        finally
        {
            Console.WriteLine("\nRequest execution completed.");
            Console.WriteLine($"Timestamp   : {DateTime.Now:dd-MM-yyyy HH:mm:ss}");
            Console.WriteLine($"Total processed requests: {HttpResponseService.TotalRequests}");
        }
    }

    private static void ShowError(string title, HttpResponseException ex)
    {
        Console.WriteLine($"\n==================== {title} ====================");
        Console.WriteLine($"Request URL : {ex.RequestUrl}");
        Console.WriteLine($"Status Code : {ex.StatusCode}");
        Console.WriteLine($"Status Name : {ex.StatusName}");
        Console.WriteLine($"Exception   : {ex.GetType().Name}");
        Console.WriteLine($"Message     : {ex.Message}");
        Console.WriteLine($"Raised At   : {ex.Timestamp:dd-MM-yyyy HH:mm:ss}");
    }

    private static void ShowHistory()
    {
        Console.WriteLine("\n==================== REQUEST HISTORY ====================");
        if (Service.History.Count == 0) Console.WriteLine("No requests yet.");
        foreach (string entry in Service.History) Console.WriteLine(entry);
    }

    private static void ShowStatistics()
    {
        var stats = HttpResponseService.GetResponseStatistics();
        Console.WriteLine("\n==================== RESPONSE STATISTICS ====================");
        Console.WriteLine($"Total Requests        : {stats.TotalRequests}");
        Console.WriteLine($"Successful Responses  : {stats.SuccessfulResponses}");
        Console.WriteLine($"Redirection Responses : {stats.RedirectionResponses}");
        Console.WriteLine($"Client-Side Errors    : {stats.ClientErrors}");
        Console.WriteLine($"Server-Side Errors    : {stats.ServerErrors}");
    }
}

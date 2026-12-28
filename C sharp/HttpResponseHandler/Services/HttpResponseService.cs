using HttpResponseHandler.Exceptions;
using HttpResponseHandler.Models;

namespace HttpResponseHandler.Services;

public class HttpResponseService
{
    private const int MaxRequests = 100;
    private const int TimeoutSeconds = 30;

    private static int _total, _success, _redirection, _clientErrors, _serverErrors;

    private readonly List<string> _history = new();
    private readonly Dictionary<string, ApiResponse> _cache = new();
    private readonly HashSet<string> _registeredEmails =
        new(StringComparer.OrdinalIgnoreCase) { "john@example.com" };
    private readonly Dictionary<int, string> _resources = new() { [1] = "Laptop", [2] = "Keyboard" };

    // Name and default message for every error status code.
    private static readonly Dictionary<int, (string Name, string Message)> Errors = new()
    {
        [400] = ("Bad Request", "Invalid request data."),
        [401] = ("Unauthorized", "Authentication token is missing or invalid."),
        [403] = ("Forbidden", "You do not have permission to access this resource."),
        [404] = ("Not Found", "The requested resource does not exist."),
        [405] = ("Method Not Allowed", "The HTTP method is not supported for this resource."),
        [408] = ("Request Timeout", "The request was not received within the allowed time."),
        [409] = ("Conflict", "The resource already exists."),
        [422] = ("Unprocessable Content", "The request format is valid but field values are invalid."),
        [429] = ("Too Many Requests", "Request limit exceeded. Please try again later."),
        [500] = ("Internal Server Error", "An unexpected server failure occurred."),
        [501] = ("Not Implemented", "The requested functionality is not supported by the server."),
        [502] = ("Bad Gateway", "Invalid response received from the upstream server."),
        [503] = ("Service Unavailable", "Server is temporarily unavailable."),
        [504] = ("Gateway Timeout", "The upstream server did not respond in time."),
    };

    public static int TotalRequests => _total;
    public IReadOnlyList<string> History => _history;

    public ApiResponse ProcessRequest(int statusCode)
    {
        HttpRequest request = BuildRequest(statusCode);
        try
        {
            ApiResponse response = HandleResponse(statusCode, request);
            Record(response.StatusCode, response.StatusName, request);
            return response;
        }
        catch (HttpResponseException ex)
        {
            Record(ex.StatusCode, ex.StatusName, request);
            throw;   // rethrow and keep the original stack trace
        }
    }

    public ApiResponse HandleResponse(int statusCode, HttpRequest? request = null)
    {
        request ??= BuildRequest(statusCode);

        switch (statusCode)
        {
            case 200:
                return Success(200, "OK", "Request processed successfully.", "User profile: Demo User");
            case 201:
                return Success(201, "Created", "Resource created successfully.", "New user id: 101");
            case 202:
                return Success(202, "Accepted", "Request accepted for processing.", "Job id: JOB-5001");
            case 204:
                return Success(204, "No Content", "Request succeeded with no content.", null);

            case 304:
                return GetCachedResource(request);
            case 301:
            case 302:
            case 303:
            case 307:
            case 308:
                RedirectRequest(statusCode, request);
                break;

            case 400:
            case 405:
            case 408:
            case 409:
            case 422:
            case 429:
                ValidateRequest(request);
                break;
            case 401:
                AuthenticateUser(request);
                break;
            case 403:
                AuthorizeUser(request);
                break;
            case 404:
                FindResource(request);
                break;

            // Server failures are simulated with boolean test conditions.
            case 500:
                CheckServer(request.Url, databaseFailed: true);
                break;
            case 501:
                CheckServer(request.Url, featureMissing: true);
                break;
            case 502:
                CheckServer(request.Url, invalidUpstreamReply: true);
                break;
            case 503:
                CheckServer(request.Url, underMaintenance: true);
                break;
            case 504:
                CheckServer(request.Url, upstreamTimedOut: true);
                break;

            default:
                throw new ArgumentOutOfRangeException(nameof(statusCode), statusCode,
                    "Unsupported HTTP status code.");
        }

        throw new InvalidOperationException($"Scenario for {statusCode} did not raise its exception.");
    }

    public void ValidateRequest(HttpRequest request)
    {
        if (request.RequestCount > MaxRequests)
            throw ClientError(429, request.Url);
        if (request.ElapsedSeconds > TimeoutSeconds)
            throw ClientError(408, request.Url);
        if (request.Url == "/api/products" && request.Method == "DELETE")
            throw ClientError(405, request.Url);
        if (string.IsNullOrWhiteSpace(request.Body))
            throw ClientError(400, request.Url);
        if (request.Age < 18)
            throw ClientError(422, request.Url, "Age must be 18 or above.");
        if (request.Url == "/api/register" && _registeredEmails.Contains(request.Email))
            throw ClientError(409, request.Url, "This email is already registered.");
    }

    public void AuthenticateUser(HttpRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Token))
            throw ClientError(401, request.Url);
    }

    public void AuthorizeUser(HttpRequest request)
    {
        AuthenticateUser(request);
        if (request.Role != "Admin")
            throw ClientError(403, request.Url);
    }

    public string FindResource(HttpRequest request) =>
        _resources.TryGetValue(request.ResourceId, out string? item)
            ? item
            : throw ClientError(404, request.Url);

    public void RedirectRequest(int statusCode, HttpRequest request)
    {
        string url = request.Url;
        string target = url.Replace("/v1/", "/v2/");

        (string name, string message) = statusCode switch
        {
            301 => ("Moved Permanently", "The requested resource has moved permanently."),
            302 => ("Found", "The resource was found temporarily at another location."),
            303 => ("See Other", "See the other location for the result."),
            307 => ("Temporary Redirect", "Temporarily redirected. The HTTP method is preserved."),
            308 => ("Permanent Redirect", "Permanently redirected. The HTTP method is preserved."),
            _ => throw new ArgumentOutOfRangeException(nameof(statusCode), statusCode,
                "Not a redirect status code.")
        };
        if (statusCode == 303) target = "/api/v2/orders/101";

        throw new RedirectionException(statusCode, name, url, target, request.Method, message);
    }

    public void DisplayResponse(ApiResponse response, string requestUrl)
    {
        string title = response.StatusCode == 304 ? "REDIRECTION RESPONSE" : "HTTP RESPONSE";
        Console.WriteLine($"\n==================== {title} ====================");
        Console.WriteLine($"Request URL : {requestUrl}");
        Console.WriteLine(response);
    }

    public static (int TotalRequests, int SuccessfulResponses, int RedirectionResponses,
        int ClientErrors, int ServerErrors) GetResponseStatistics() =>
        (_total, _success, _redirection, _clientErrors, _serverErrors);

    // Creates the test request used to demonstrate each status code.
    public HttpRequest BuildRequest(int statusCode) => statusCode switch
    {
        201 => new() { Url = "/api/users", Method = "POST" },
        202 => new() { Url = "/api/reports/generate", Method = "POST" },
        204 => new() { Url = "/api/users/1", Method = "DELETE" },
        301 => new() { Url = "/api/v1/profile" },
        302 => new() { Url = "/api/v1/dashboard" },
        303 => new() { Url = "/api/v1/orders", Method = "POST" },
        304 => new() { Url = "/api/products" },
        307 => new() { Url = "/api/v1/upload", Method = "POST" },
        308 => new() { Url = "/api/v1/payments", Method = "PUT" },
        400 => new() { Url = "/api/orders", Method = "POST", Body = "" },
        401 => new() { Url = "/api/login", Method = "POST", Token = null },
        403 => new() { Url = "/api/admin/dashboard" },
        404 => new() { Url = "/api/products/999", ResourceId = 999 },
        405 => new() { Url = "/api/products", Method = "DELETE" },
        408 => new() { Url = "/api/upload", Method = "POST", ElapsedSeconds = 45 },
        409 => new() { Url = "/api/register", Method = "POST", Email = "john@example.com" },
        422 => new() { Url = "/api/register", Method = "POST", Age = 12 },
        429 => new() { Url = "/api/search", RequestCount = 101 },
        500 => new() { Url = "/api/users" },
        501 => new() { Url = "/api/export/xml" },
        502 => new() { Url = "/api/payments" },
        503 => new() { Url = "/api/reports" },
        504 => new() { Url = "/api/inventory" },
        _ => new()
    };

    private ApiResponse GetCachedResource(HttpRequest request)
    {
        if (!_cache.TryGetValue(request.Url, out ApiResponse? cached))
        {
            cached = Success(200, "OK", "Resource fetched.", "Product list: Laptop, Keyboard");
            _cache[request.Url] = cached;
            Console.WriteLine("\nFirst fetch: 200 OK, response saved in cache.");
        }

        Console.WriteLine("Resource unchanged: reusing the cached response.");
        return cached with
        {
            StatusCode = 304,
            StatusName = "Not Modified",
            Message = "Resource not modified. Cached response reused.",
            Timestamp = DateTime.Now
        };
    }

    private static void CheckServer(string url, bool databaseFailed = false, bool featureMissing = false,
        bool invalidUpstreamReply = false, bool underMaintenance = false, bool upstreamTimedOut = false)
    {
        if (databaseFailed)
            throw ServerError(500, url, "Database operation failed unexpectedly.");
        if (featureMissing) throw ServerError(501, url);
        if (invalidUpstreamReply) throw ServerError(502, url);
        if (underMaintenance) throw ServerError(503, url);
        if (upstreamTimedOut) throw ServerError(504, url);
    }

    private static ClientErrorException ClientError(int code, string url, string? message = null) =>
        new(code, Errors[code].Name, url, message ?? Errors[code].Message);

    private static ServerErrorException ServerError(int code, string url, string? message = null) =>
        new(code, Errors[code].Name, url, message ?? Errors[code].Message);

    private static ApiResponse Success(int code, string name, string message, object? data) =>
        new(code, name, message, data, DateTime.Now);

    private void Record(int code, string name, HttpRequest request)
    {
        _total++;
        switch (code / 100)
        {
            case 2: _success++; break;
            case 3: _redirection++; break;
            case 4: _clientErrors++; break;
            case 5: _serverErrors++; break;
        }
        _history.Add($"{DateTime.Now:HH:mm:ss} | {request.Method,-6} {request.Url,-24} | {code} {name}");
    }
}

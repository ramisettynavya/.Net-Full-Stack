namespace HttpResponseHandler.Models;

// A simulated request. The defaults describe a valid request.
public class HttpRequest
{
    public string Url { get; init; } = "/api/profile";
    public string Method { get; init; } = "GET";
    public string? Token { get; init; } = "demo-token";   // fake value, not a real credential
    public string Role { get; init; } = "User";
    public int ResourceId { get; init; } = 1;
    public string? Body { get; init; } = "{ }";
    public string Email { get; init; } = "new.user@example.com";
    public int Age { get; init; } = 25;
    public int ElapsedSeconds { get; init; } = 1;
    public int RequestCount { get; init; } = 1;
}

namespace HttpResponseHandler.Exceptions;

public class RedirectionException : HttpResponseException
{
    public string RedirectUrl { get; }
    public string OriginalMethod { get; }

    // 307 and 308 keep the original method. After 301, 302 and 303, clients
    // normally follow a POST with a GET (303 is designed for exactly that).
    public string RedirectMethod =>
        StatusCode is 307 or 308 || OriginalMethod == "HEAD" ? OriginalMethod : "GET";

    public RedirectionException(int statusCode, string statusName, string requestUrl,
        string redirectUrl, string originalMethod, string message)
        : base(statusCode, statusName, requestUrl, message)
    {
        RedirectUrl = redirectUrl;
        OriginalMethod = originalMethod;
    }
}

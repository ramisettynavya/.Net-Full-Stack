namespace HttpResponseHandler.Models;

public record ApiResponse(int StatusCode, string StatusName, string Message, object? Data, DateTime Timestamp)
{
    public override string ToString() =>
        $"Status Code : {StatusCode}\n" +
        $"Status Name : {StatusName}\n" +
        $"Message     : {Message}\n" +
        $"Data        : {Data ?? "null"}\n" +
        $"Timestamp   : {Timestamp:dd-MM-yyyy HH:mm:ss}";
}

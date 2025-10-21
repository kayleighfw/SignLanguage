using backend.Data;
using backend.authorization.application;
using backend.authorization.domain;
using backend.Dtos;
using backend.admin.application;
using backend.grpc;
using Grpc.Net.Client;
using Microsoft.AspNetCore.Http.Features;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// ----------------------
// DATABASE
// ----------------------
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"), sqlOptions =>
        sqlOptions.EnableRetryOnFailure()));


// ----------------------
// SERVICES
// ----------------------
builder.Services.AddSingleton<EmailService>();
builder.Services.AddScoped<PasswordResetService>();
builder.Services.AddScoped<AuthService>();
builder.Services.AddScoped<VideoUploaderService>();


// gRPC channel hergebruiken voor beide services
var grpcChannel = GrpcChannel.ForAddress("http://77.160.45.81:50051");
builder.Services.AddSingleton(grpcChannel);

// VideoServiceClient 
builder.Services.AddSingleton(provider =>
    new VideoService.VideoServiceClient(grpcChannel));

// GestureServiceClient 
builder.Services.AddSingleton(provider =>
    new GestureService.GestureServiceClient(grpcChannel));

builder.Services.Configure<FormOptions>(options =>
{
    options.MultipartBodyLengthLimit = 200_000_000; // 200 MB
});

// ----------------------
// CORS
// ----------------------
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy => policy
            .WithOrigins("http://localhost:3000")
            .AllowAnyHeader()
            .AllowAnyMethod());
});

// ----------------------
// CONTROLLERS
// ----------------------
builder.Services.AddControllers();

var app = builder.Build();

// ----------------------
// ?
// ----------------------
app.UseRouting();
app.UseCors("AllowReactApp");
app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

// ----------------------
// HAND RECOGNITION
// ----------------------
app.MapPost("/api/hand/recognize", async (GestureRequestDto requestDto, GestureService.GestureServiceClient client) =>
{
    try
    {
        using var call = client.Predict();

        foreach (var handDto in requestDto.Hands)
        {
            var landmarks = new Landmarks();
            foreach (var l in handDto.Landmarks)
            {
                landmarks.Landmarks_.Add(new Landmark
                {
                    X = l.X,
                    Y = l.Y,
                    Z = l.Z
                });
            }
            landmarks.Handedness = handDto.Handedness ?? "";

            Console.WriteLine($"[Backend] Sending {landmarks.Landmarks_.Count} landmarks for hand {landmarks.Handedness}");

            await call.RequestStream.WriteAsync(new PredictRequest
            {
                SessionId = requestDto.SessionId ?? "local_session",
                Hands = { landmarks }
            });
        }

        await call.RequestStream.CompleteAsync();

        var results = new List<string>();
        while (await call.ResponseStream.MoveNext(default))
        {
            var prediction = call.ResponseStream.Current;
            Console.WriteLine($"[Backend] Received prediction: {prediction.Result}");
            results.Add(prediction.Result);
        }

        return Results.Ok(new { gestures = results });
    }
    catch (Grpc.Core.RpcException ex)
    {
        Console.WriteLine("gRPC error: " + ex.Status.Detail);
        return Results.Problem(ex.Status.Detail);
    }
    catch (Exception ex)
    {
        Console.WriteLine("Unexpected error: " + ex.Message);
        return Results.Problem("Unexpected error: " + ex.Message);
    }
});

// ----------------------
// DATABASE INIT EN ADMIN USER
// ----------------------
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

    // Voer migraties uit
    db.Database.Migrate();

    // Voeg standaard admin toe als deze nog niet bestaat
    if (!db.Users.Any(u => u.Username == "adminUser"))
    {
        var admin = User.Create("adminUser", "admin@mail.com", "Admin123!", "admin");
        db.Users.Add(admin);
        db.SaveChanges();
        Console.WriteLine("Admin user aangemaakt: adminUser / Admin123!");
    }
    else
    {
        Console.WriteLine("Admin user bestaat al");
    }
}

// ----------------------
// RUN APP
// ----------------------
app.Run();

namespace backend.Dtos
{
    public class GestureRequestDto
{
    public string SessionId { get; set; } = "local_session";

    public HandDto[] Hands { get; set; } = Array.Empty<HandDto>();
}

public class HandDto
{
    public string? Handedness { get; set; }
    public LandmarkDto[] Landmarks { get; set; } = Array.Empty<LandmarkDto>();
}

public class LandmarkDto
{
    public float X { get; set; }
    public float Y { get; set; }
    public float Z { get; set; }
}

}

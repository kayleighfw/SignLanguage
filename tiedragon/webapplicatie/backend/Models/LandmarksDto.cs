namespace backend.Models
{
    public class LandmarksDto
    {
        public float[] x { get; set; } = Array.Empty<float>();
        public float[] y { get; set; } = Array.Empty<float>();
        public float[] z { get; set; } = Array.Empty<float>();
    }
}
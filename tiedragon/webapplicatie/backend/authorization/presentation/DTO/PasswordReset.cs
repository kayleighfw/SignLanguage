namespace backend.Dtos
{
    public class PasswordResetDto
    {
        public string Username { get; set; } = null!;
        public string Code { get; set; } = null!;
        public DateTime Expiration { get; set; }
    }
}

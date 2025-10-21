using System;

namespace backend.authorization.domain
{
    public class PasswordReset
    {
        public int Id { get; set; }          
        public string Username { get; set; } = null!;
        public string Code { get; set; } = null!;
        public DateTime Expiration { get; set; }
    }
}

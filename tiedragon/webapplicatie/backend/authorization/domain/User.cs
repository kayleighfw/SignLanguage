using backend.authorization.exceptions;
using System.Text.RegularExpressions;

namespace backend.authorization.domain
{
    public class User
    {
        public int Id { get; private set; }
        public string Username { get; private set; } = null!;
        public string Email { get; private set; } = "";
        public string Password { get; private set; } = null!;
        public string Role { get; private set; } = "user";

        // private constructor zodat je alleen via Create een user kan maken
        private User() { }

        // nieuwe user maken
        public static User Create(string username, string email, string password, string role = "user")
        {
            if (!IsStrongPassword(password))
                throw new OngeldigeWachtwoordExceptie(); // exceptie

            return new User
            {
                Username = username,
                Email = email,
                Password = password,
                Role = role
            };
        }

        // wachtwoord updaten
        public void UpdatePassword(string newPassword)
        {
            if (!IsStrongPassword(newPassword))
                throw new OngeldigeWachtwoordExceptie();

            Password = newPassword;
        }

        private static bool IsStrongPassword(string password)
        {
            // minimaal 1 hoofdletter, 1 cijfer en 1 speciaal teken
            var pattern = @"^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$";
            return Regex.IsMatch(password, pattern);
        }
    }
}

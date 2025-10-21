using backend.authorization.domain;
using backend.Data;
using Microsoft.EntityFrameworkCore;

namespace backend.authorization.application
{
    public class AuthService
    {
        private readonly AppDbContext _db;
        private readonly EmailService _emailService;
        private readonly PasswordResetService _passwordResetService;

        public AuthService(AppDbContext db, EmailService emailService, PasswordResetService passwordResetService)
        {
            _db = db;
            _emailService = emailService;
            _passwordResetService = passwordResetService;
        }

        public async Task<User?> GetUserByEmail(string email) =>
            await _db.Users.FirstOrDefaultAsync(u => u.Email == email);

        public async Task<User?> GetUserByUsername(string username) =>
            await _db.Users.FirstOrDefaultAsync(u => u.Username == username);

        public async Task<User?> GetUserByCredentials(string username, string password) =>
            await _db.Users.FirstOrDefaultAsync(u => u.Username == username && u.Password == password);

        public async Task<List<User>> GetAllUsers() => await _db.Users.ToListAsync();

        public async Task RegisterUser(string username, string email, string password, string role = "user")
        {
            if (await _db.Users.AnyAsync(u => u.Username == username))
                throw new Exception("Gebruikersnaam bestaat al");

            if (await _db.Users.AnyAsync(u => u.Email == email))
                throw new Exception("Email bestaat al");

            var user = User.Create(username, email, password, role);
            _db.Users.Add(user);
            await _db.SaveChangesAsync();

            await _emailService.SendRegistrationEmail(email, username);
        }

        public async Task<PasswordReset> GenerateResetCode(string email)
        {
            var user = await GetUserByEmail(email);
            if (user == null) throw new Exception("Gebruiker niet gevonden");

            return await _passwordResetService.GenerateResetCode(user);
        }

        public async Task ResetPasswordWithCode(string username, string code, string newPassword)
        {
            var user = await GetUserByUsername(username);
            if (user == null) throw new Exception("Gebruiker niet gevonden");

            await _passwordResetService.ResetPassword(user, code, newPassword);
        }
    }
}

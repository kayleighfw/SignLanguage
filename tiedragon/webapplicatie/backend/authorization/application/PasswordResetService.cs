using backend.authorization.domain;
using backend.Data;
using Microsoft.EntityFrameworkCore;

namespace backend.authorization.application
{
    public class PasswordResetService
    {
        private readonly AppDbContext _db;
        private readonly EmailService _emailService;
        private static readonly Random _random = new();

        public PasswordResetService(AppDbContext db, EmailService emailService)
        {
            _db = db;
            _emailService = emailService;
        }

        public async Task<PasswordReset> GenerateResetCode(User user)
        {
            // oude codes verwijderen
            var oldCodes = await _db.PasswordResets
                .Where(r => r.Username == user.Username)
                .ToListAsync();

            _db.PasswordResets.RemoveRange(oldCodes);

            var code = _random.Next(100000, 999999).ToString();

            var reset = new PasswordReset
            {
                Username = user.Username,
                Code = code,
                Expiration = DateTime.UtcNow.AddMinutes(15)
            };

            _db.PasswordResets.Add(reset);
            await _db.SaveChangesAsync();

            await _emailService.SendResetCodeEmail(user.Email, user.Username, code);

            return reset;
        }

        public async Task<bool> VerifyResetCode(string username, string code)
        {
            var entry = await _db.PasswordResets
                .FirstOrDefaultAsync(r => r.Username == username && r.Code == code);

            return entry != null && entry.Expiration > DateTime.UtcNow;
        }

        public async Task ResetPassword(User user, string code, string newPassword)
        {
            var valid = await VerifyResetCode(user.Username, code);
            if (!valid) throw new Exception("Ongeldige reset code");

            user.UpdatePassword(newPassword);
            await _db.SaveChangesAsync();

            // verwijder gebruikte codes
            var usedCodes = await _db.PasswordResets
                .Where(r => r.Username == user.Username)
                .ToListAsync();

            _db.PasswordResets.RemoveRange(usedCodes);
            await _db.SaveChangesAsync();
        }
    }
}

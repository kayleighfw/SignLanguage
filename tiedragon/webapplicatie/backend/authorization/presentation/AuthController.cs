using Microsoft.AspNetCore.Mvc;
using backend.authorization.application;
using backend.authorization.domain;
using backend.authorization.exceptions;
using backend.Dtos;
using System.Linq;
using System.Threading.Tasks;

namespace backend.controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AuthService _authService;

        public AuthController(AuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest request)
        {
            if (request.Password != request.ConfirmPassword)
                return BadRequest(new { success = false, message = "Wachtwoorden komen niet overeen" });

            try
            {
                await _authService.RegisterUser(request.Username, request.Email, request.Password, "user");
                return Ok(new { success = true, message = "User registered" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            var user = await _authService.GetUserByCredentials(request.Username, request.Password);
            if (user == null)
                return Unauthorized(new { success = false, message = "Invalid credentials" });

            return Ok(new { success = true, username = user.Username, role = user.Role });
        }

        [HttpGet("users")]
        public async Task<IActionResult> GetUsers()
        {
            var users = await _authService.GetAllUsers();
            var safeUsers = users.Select(u => new { u.Id, u.Username, u.Role });
            return Ok(safeUsers);
        }

        [HttpGet("tolkPage")]
        public async Task<IActionResult> TolkPage([FromQuery] string username)
        {
            var user = await _authService.GetUserByUsername(username);
            if (user == null) return Unauthorized();
            if (user.Role != "tolk") return Forbid("Geen toegang");

            return Ok(new { message = "Welkom op de tolk pagina!" });
        }

        [HttpPost("forgot")]
        public async Task<IActionResult> ForgotPassword([FromBody] EmailRequest request)
        {
            try
            {
                var reset = await _authService.GenerateResetCode(request.Email);
                return Ok(new { success = true, username = reset.Username, expiresAt = reset.Expiration });
            }
            catch (GebruikerNietGevondenExceptie)
            {
                return BadRequest(new { success = false, message = "E-mail niet gevonden" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }

        [HttpPost("resetWithCode")]
        public async Task<IActionResult> ResetWithCode([FromBody] ResetRequest request)
        {
            try
            {
                await _authService.ResetPasswordWithCode(request.Username, request.Code, request.NewPassword);
                return Ok(new { success = true, message = "Wachtwoord succesvol veranderd" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }
    }
}

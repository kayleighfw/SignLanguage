using Xunit;
using backend.authorization.domain;
using backend.authorization.exceptions;
using System;

namespace backend.Tests.authorization.domain
{
    public class UserTests
    {
        [Fact]
        public void Create_ValidUser_CreatesUserCorrectly()
        {
            // arrange
            string username = "Test";
            string email = "test@hotmail.com";
            string password = "Sterk123!";

            // avt
            var user = User.Create(username, email, password);

            // assert
            Assert.Equal(username, user.Username);
            Assert.Equal(email, user.Email);
            Assert.Equal(password, user.Password);
            Assert.Equal("user", user.Role); 
        }

        [Fact]
        public void Create_WeakPassword_ThrowsException()
        {
            // arrnge
            string weakPassword = "weak";

            // act & assert
            Assert.Throws<OngeldigeWachtwoordExceptie>(() =>
                User.Create("Test", "test@hotmail.com", weakPassword)
            );
        }

        [Fact]
        public void UpdatePassword_ValidPassword_UpdatesPassword()
        {
            // arrange
            var user = User.Create("Test", "test@hotmail.com", "Sterk123!");
            string newPassword = "NieuwSterk123!";

            // act
            user.UpdatePassword(newPassword);

            // assert
            Assert.Equal(newPassword, user.Password);
        }

        [Fact]
        public void UpdatePassword_WeakPassword_ThrowsException()
        {
            // arrange
            var user = User.Create("Test", "test@hotmail.com", "Sterk123!");
            string weakPassword = "weak";

            // act & assert
            Assert.Throws<OngeldigeWachtwoordExceptie>(() =>
                user.UpdatePassword(weakPassword)
            );
        }
    }
}

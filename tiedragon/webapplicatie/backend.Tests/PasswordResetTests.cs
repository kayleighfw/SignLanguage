using System;
using backend.authorization.domain;
using Xunit;

namespace backend.tests.domain
{
    public class PasswordResetTests
    {
        [Fact]
        public void CanCreatePasswordReset()
        {
            // arrange
            var username = "testuser";
            var code = "123456";
            var expiration = DateTime.UtcNow.AddMinutes(15);

            // act
            var reset = new PasswordReset
            {
                Id = 1,
                Username = username,
                Code = code,
                Expiration = expiration
            };

            // assert
            Assert.Equal(1, reset.Id);
            Assert.Equal(username, reset.Username);
            Assert.Equal(code, reset.Code);
            Assert.Equal(expiration, reset.Expiration);
        }

        [Fact]
        public void Expiration_ShouldBeInFuture()
        {
            // arrange
            var reset = new PasswordReset
            {
                Username = "user",
                Code = "654321",
                Expiration = DateTime.UtcNow.AddMinutes(15)
            };

            // act & assert
            Assert.True(reset.Expiration > DateTime.UtcNow, "Expiration date should be in the future");
        }

        [Fact]
        public void DefaultValues_ShouldBeNullOrDefault()
        {
            // arrange & act
            var reset = new PasswordReset();

            // assert
            Assert.Equal(0, reset.Id);
            Assert.Null(reset.Username);
            Assert.Null(reset.Code);
            Assert.Equal(default(DateTime), reset.Expiration);
        }
    }
}

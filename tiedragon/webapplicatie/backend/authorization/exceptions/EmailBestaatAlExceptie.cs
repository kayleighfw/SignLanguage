using System;

namespace backend.authorization.exceptions
{
    public class EmailBestaatAlExceptie : Exception
    {
        public EmailBestaatAlExceptie()
            : base("Email bestaat al. Kies een andere") { }

        public EmailBestaatAlExceptie(string message) : base(message) { }
    }
}

using System;

namespace backend.authorization.exceptions
{
    public class OngeldigeWachtwoordExceptie : Exception
    {
        public OngeldigeWachtwoordExceptie()
            : base("Wachtwoord heeft een hoofdletter, speciale teken en een nummer nodig.") { }

        public OngeldigeWachtwoordExceptie(string message) : base(message) { }
    }
}

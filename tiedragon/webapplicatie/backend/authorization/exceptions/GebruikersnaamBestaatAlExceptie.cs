using System;

namespace backend.authorization.exceptions
{
    public class GebruikersnaamBestaatAlExceptie : Exception
    {
        public GebruikersnaamBestaatAlExceptie()
            : base("Gebruikersnaam bestaat al. Kies een andere") { }

        public GebruikersnaamBestaatAlExceptie(string message) : base(message) { }
    }
}

namespace backend.authorization.exceptions
{
    public class GebruikerNietGevondenExceptie : Exception
    {
        public GebruikerNietGevondenExceptie()
            : base("Gebruiker niet gevonden.") { }

        public GebruikerNietGevondenExceptie(string message) : base(message) { }

    }
}

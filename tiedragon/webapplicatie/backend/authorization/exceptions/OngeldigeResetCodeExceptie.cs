
namespace backend.authorization.exceptions
{
    public class OngeldigeResetCodeExceptie : Exception
    {
        public OngeldigeResetCodeExceptie()
            : base("Ongeldige reset code!") { }

        public OngeldigeResetCodeExceptie(string message) : base(message) { }
    }
}

//D11JavaClass.java add files
//#JavaCodes:2_Palindrome
public class Palindrome{
  public static void main(String[] args)
    String str = "madam";
	String reversed = new StringBuilder(str).reverse().toString(); #String reversed = new StringBuilder(str).reverse().toString()
	System.out.println(str.equals(reversed)); #System.out.println(reversed);
  }
}

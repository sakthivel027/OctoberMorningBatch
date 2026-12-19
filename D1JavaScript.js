//#JavaScript file
//exceptionhandling.java
try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Exception: " + e.getMessage());
} finally {
    System.out.println("Execution completed");
}

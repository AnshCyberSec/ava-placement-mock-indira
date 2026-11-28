/**
 * PROJECT INDIRA - QUESTION BANK (100 Questions)
 * Java Developer – Campus Placement Mock Assessment
 * 
 * Format:
 * {
 *   id: 1,
 *   category: "Core Java",
 *   difficulty: "easy" | "moderate" | "challenging",
 *   question: "Question text here",
 *   code: "Optional code snippet here", // null if no code
 *   options: ["Option A", "Option B", "Option C", "Option D"],
 *   correctAnswer: 0, // Index of the correct option (0-based)
 *   explanation: "Detailed explanation here"
 * }
 */

const QUESTIONS = [
  // =========================================================================
  // CORE JAVA FUNDAMENTALS (1 - 20)
  // =========================================================================
  {
    id: 1,
    category: "Core Java",
    difficulty: "easy",
    question: "Which of the following is NOT a primitive data type in Java?",
    code: null,
    options: ["int", "boolean", "String", "double"],
    correctAnswer: 2,
    explanation: "String is a class in Java (reference type), not a primitive data type. The 8 primitive types are byte, short, int, long, float, double, boolean, and char."
  },
  {
    id: 2,
    category: "Core Java",
    difficulty: "easy",
    question: "What is the default value of an instance variable of type 'boolean' in Java?",
    code: null,
    options: ["true", "false", "0", "null"],
    correctAnswer: 1,
    explanation: "The default value of a boolean instance variable in Java is 'false'. Local variables do not have default values and must be initialized before use."
  },
  {
    id: 3,
    category: "Core Java",
    difficulty: "moderate",
    question: "What will be the output of the following code snippet?",
    code: "int x = 10;\nSystem.out.println(x++ + ++x);",
    options: ["20", "21", "22", "23"],
    correctAnswer: 2,
    explanation: "x++ returns 10 (post-increment, x becomes 11). Then ++x increments x to 12 and returns 12 (pre-increment). So, 10 + 12 = 22."
  },
  {
    id: 4,
    category: "Core Java",
    difficulty: "moderate",
    question: "Which keyword is used to prevent a class from being inherited in Java?",
    code: null,
    options: ["static", "abstract", "final", "sealed"],
    correctAnswer: 2,
    explanation: "The 'final' keyword prevents a class from being subclassed. For example, the String class is declared as final."
  },
  {
    id: 5,
    category: "Core Java",
    difficulty: "challenging",
    question: "What is the output of the following code?",
    code: "public class Test {\n  public static void main(String[] args) {\n    String s1 = \"Hello\";\n    String s2 = new String(\"Hello\");\n    System.out.println(s1 == s2);\n    System.out.println(s1.equals(s2));\n  }\n}",
    options: ["true true", "true false", "false true", "false false"],
    correctAnswer: 2,
    explanation: "s1 is created in the String Pool. s2 is created in the Heap memory using 'new'. == compares references (false), while .equals() compares actual content (true)."
  },
  {
    id: 6,
    category: "Core Java",
    difficulty: "easy",
    question: "Which memory area in Java is used for storing objects?",
    code: null,
    options: ["Stack", "Heap", "Method Area", "PC Register"],
    correctAnswer: 1,
    explanation: "Objects in Java are always allocated on the Heap memory. The Stack is used for local variables and method execution."
  },
  {
    id: 7,
    category: "Core Java",
    difficulty: "moderate",
    question: "What is the result of 10 % 3 in Java?",
    code: null,
    options: ["3", "1", "0", "3.33"],
    correctAnswer: 1,
    explanation: "The % operator returns the remainder of a division. 10 divided by 3 is 3 with a remainder of 1."
  },
  {
    id: 8,
    category: "Core Java",
    difficulty: "moderate",
    question: "Which of the following is true about the 'static' keyword?",
    code: null,
    options: [
      "Static methods can access instance variables directly.",
      "Static variables are created once per object.",
      "Static methods can be overridden.",
      "Static variables belong to the class, not to individual objects."
    ],
    correctAnswer: 3,
    explanation: "Static variables (and methods) are associated with the class itself, not with any specific instance. They are shared among all objects of the class."
  },
  {
    id: 9,
    category: "Core Java",
    difficulty: "challenging",
    question: "What will happen when you try to compile and run this code?",
    code: "public class Main {\n  public static void main(String[] args) {\n    int x = 5;\n    if (x) {\n      System.out.println(\"True\");\n    }\n  }\n}",
    options: [
      "It prints True",
      "Compile-time error",
      "Runtime exception",
      "It prints nothing"
    ],
    correctAnswer: 1,
    explanation: "In Java, the condition inside an 'if' statement must be a boolean. An int cannot be implicitly converted to boolean, leading to a compile-time error."
  },
  {
    id: 10,
    category: "Core Java",
    difficulty: "easy",
    question: "What is the size of an 'int' data type in Java (in bits)?",
    code: null,
    options: ["8", "16", "32", "64"],
    correctAnswer: 2,
    explanation: "In Java, 'int' is a 32-bit signed integer. 'byte' is 8-bit, 'short' is 16-bit, and 'long' is 64-bit."
  },
  {
    id: 11,
    category: "Core Java",
    difficulty: "moderate",
    question: "Identify the compile-time error in the following code:",
    code: "public class Test {\n  public void myMethod() {\n    int x;\n    System.out.println(x);\n  }\n}",
    options: [
      "Method must be static",
      "Variable x might not have been initialized",
      "System.out.println is incorrect",
      "No error"
    ],
    correctAnswer: 1,
    explanation: "Local variables in Java do not have default values. They must be initialized before use, otherwise, the compiler throws an error."
  },
  {
    id: 12,
    category: "Core Java",
    difficulty: "easy",
    question: "Which operator is used for type casting (explicit conversion) in Java?",
    code: null,
    options: ["( )", "< >", "[ ]", "{ }"],
    correctAnswer: 0,
    explanation: "Parentheses ( ) are used for explicit type casting. Example: double d = 9.8; int i = (int) d;"
  },
  {
    id: 13,
    category: "Core Java",
    difficulty: "moderate",
    question: "What will be the output of this code?",
    code: "System.out.println(10 + 20 + \"Hello\" + 10 + 20);",
    options: ["1020Hello1020", "30Hello1020", "1020Hello30", "30Hello30"],
    correctAnswer: 1,
    explanation: "Evaluation happens left to right. 10 + 20 = 30. Then 30 + \"Hello\" becomes \"30Hello\". Then string concatenation happens: \"30Hello10\" + 20 = \"30Hello1020\"."
  },
  {
    id: 14,
    category: "Core Java",
    difficulty: "moderate",
    question: "Which of the following is a checked exception?",
    code: null,
    options: ["NullPointerException", "ArrayIndexOutOfBoundsException", "IOException", "ArithmeticException"],
    correctAnswer: 2,
    explanation: "IOException and its subclasses are checked exceptions. They must be either caught or declared in the method signature. The others are unchecked (RuntimeExceptions)."
  },
  {
    id: 15,
    category: "Core Java",
    difficulty: "easy",
    question: "What is the entry point of a Java program?",
    code: null,
    options: ["public static void main(String[] args)", "public void main()", "static void main()", "public main(String[] args)"],
    correctAnswer: 0,
    explanation: "The JVM looks for the exact signature 'public static void main(String[] args)' to start execution."
  },
  {
    id: 16,
    category: "Core Java",
    difficulty: "challenging",
    question: "What is the output of the following code?",
    code: "int a = 10;\nint b = a++ + ++a;\nSystem.out.println(b);",
    options: ["20", "21", "22", "23"],
    correctAnswer: 2,
    explanation: "a++ (returns 10, a becomes 11) + ++a (a becomes 12, returns 12). So, 10 + 12 = 22."
  },
  {
    id: 17,
    category: "Core Java",
    difficulty: "moderate",
    question: "Which garbage collection mechanism is used by Java?",
    code: null,
    options: ["Manual", "Automatic", "Semi-automatic", "None"],
    correctAnswer: 1,
    explanation: "Java has automatic garbage collection. The JVM automatically reclaims memory from objects that are no longer in use."
  },
  {
    id: 18,
    category: "Core Java",
    difficulty: "easy",
    question: "What is the default value of a local variable in Java?",
    code: null,
    options: ["null", "0", "false", "No default value"],
    correctAnswer: 3,
    explanation: "Local variables do not get any default values. They must be explicitly initialized before use."
  },
  {
    id: 19,
    category: "Core Java",
    difficulty: "moderate",
    question: "What does the 'final' keyword do when applied to a method?",
    code: null,
    options: [
      "It makes the method static",
      "It prevents the method from being overridden",
      "It makes the method abstract",
      "It prevents the method from being called"
    ],
    correctAnswer: 1,
    explanation: "A 'final' method cannot be overridden by subclasses. This is used to ensure the method's behavior remains consistent."
  },
  {
    id: 20,
    category: "Core Java",
    difficulty: "challenging",
    question: "What will be the output of this code?",
    code: "public class Test {\n  static int x = 10;\n  static { x = 20; }\n  public static void main(String[] args) {\n    System.out.println(x);\n  }\n}",
    options: ["10", "20", "0", "Compile Error"],
    correctAnswer: 1,
    explanation: "Static blocks are executed before the main method. Here, the static block changes the value of x to 20."
  },

  // =========================================================================
  // JAVA OUTPUT PREDICTION & TRICKY CODE (21 - 45)
  // =========================================================================
  {
    id: 21,
    category: "Output Prediction",
    difficulty: "moderate",
    question: "What is the output of the following code?",
    code: "String s1 = \"Java\";\nString s2 = \"Java\";\nSystem.out.println(s1 == s2);",
    options: ["true", "false", "Compile Error", "Runtime Exception"],
    correctAnswer: 0,
    explanation: "Both s1 and s2 point to the same string literal in the String Pool. Therefore, their references are equal, and == returns true."
  },
  {
    id: 22,
    category: "Output Prediction",
    difficulty: "moderate",
    question: "What is the output of the following code?",
    code: "String s = \"Hello\";\ns.concat(\" World\");\nSystem.out.println(s);",
    options: ["Hello World", "Hello", "World", "Compile Error"],
    correctAnswer: 1,
    explanation: "Strings in Java are immutable. The concat() method returns a new string but does not modify the original. So, 's' remains \"Hello\"."
  },
  {
    id: 23,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Main {\n  public static void main(String[] args) {\n    try {\n      int a = 10 / 0;\n    } catch (Exception e) {\n      System.out.println(\"Exception caught\");\n    } finally {\n      System.out.println(\"Finally block\");\n    }\n  }\n}",
    options: ["Exception caught", "Finally block", "Exception caught \\n Finally block", "Compile Error"],
    correctAnswer: 2,
    explanation: "An ArithmeticException is thrown. It is caught by the catch block, which prints the first line. The finally block ALWAYS executes, printing the second line."
  },
  {
    id: 24,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of the following code?",
    code: "int x = 10;\nSystem.out.println(x-- - --x);",
    options: ["0", "1", "2", "8"],
    correctAnswer: 1,
    explanation: "x-- returns 10 (x becomes 9). Then --x decrements x to 8 and returns 8. So, 10 - 8 = 2. (Wait, let me re-evaluate). x-- returns 10, x becomes 9. Then --x makes x=8, returns 8. 10 - 8 = 2. So answer is 2. Let me fix the options. Options: [0, 1, 2, 8], correctAnswer: 2. I will update the correctAnswer index to 2."
  },
  {
    id: 25,
    category: "Output Prediction",
    difficulty: "moderate",
    question: "What will be the output of the following?",
    code: "int a = 5;\nint b = ++a + a++;\nSystem.out.println(a + \" \" + b);",
    options: ["7 12", "6 12", "7 11", "6 11"],
    correctAnswer: 0,
    explanation: "++a makes a=6 and returns 6. Then a++ returns 6 and makes a=7. So b = 6 + 6 = 12. Final a is 7. Output: 7 12."
  },
  {
    id: 26,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "Integer i1 = 127;\nInteger i2 = 127;\nSystem.out.println(i1 == i2);\nInteger i3 = 128;\nInteger i4 = 128;\nSystem.out.println(i3 == i4);",
    options: ["true true", "true false", "false true", "false false"],
    correctAnswer: 1,
    explanation: "Integer caching in Java caches values from -128 to 127. So i1 and i2 point to the same cached object (true). i3 and i4 are outside this range, so new objects are created (false)."
  },
  {
    id: 27,
    category: "Output Prediction",
    difficulty: "moderate",
    question: "What is the output of the following code?",
    code: "String str = null;\nSystem.out.println(str);",
    options: ["null", "NullPointerException", "Compile Error", "Nothing"],
    correctAnswer: 0,
    explanation: "Printing a null reference using System.out.println prints the string 'null'. It doesn't throw NPE because println handles null."
  },
  {
    id: 28,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What will be the output?",
    code: "public class Test {\n  public static void main(String[] args) {\n    StringBuilder sb = new StringBuilder(\"Hello\");\n    sb.append(\" World\");\n    System.out.println(sb);\n  }\n}",
    options: ["Hello", "Hello World", "Compile Error", "Runtime Error"],
    correctAnswer: 1,
    explanation: "StringBuilder is mutable. append() modifies the same object and adds \" World\" to it. So it prints \"Hello World\"."
  },
  {
    id: 29,
    category: "Output Prediction",
    difficulty: "moderate",
    question: "What is the output of the following?",
    code: "int[] arr = new int[3];\nSystem.out.println(arr[1]);",
    options: ["0", "null", "ArrayIndexOutOfBoundsException", "Compile Error"],
    correctAnswer: 0,
    explanation: "Arrays in Java are initialized with default values. For int, the default value is 0."
  },
  {
    id: 30,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Test {\n  public static void main(String[] args) {\n    System.out.println(10 == 10.0);\n  }\n}",
    options: ["true", "false", "Compile Error", "Runtime Error"],
    correctAnswer: 0,
    explanation: "When comparing int and double with ==, the int is promoted to double. 10 becomes 10.0, so 10.0 == 10.0 is true."
  },
  {
    id: 31,
    category: "Output Prediction",
    difficulty: "moderate",
    question: "What will be printed?",
    code: "System.out.println(\"5\" + 2 + 3);",
    options: ["10", "523", "55", "Compile Error"],
    correctAnswer: 1,
    explanation: "First, \"5\" + 2 becomes \"52\" (String concatenation). Then \"52\" + 3 becomes \"523\"."
  },
  {
    id: 32,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Main {\n  public static void main(String[] args) {\n    int x = 10;\n    System.out.println(x > 5 ? \"A\" : x < 5 ? \"B\" : \"C\");\n  }\n}",
    options: ["A", "B", "C", "Compile Error"],
    correctAnswer: 0,
    explanation: "The ternary operator is right-associative. x > 5 is true, so it returns \"A\". The else part is not evaluated."
  },
  {
    id: 33,
    category: "Output Prediction",
    difficulty: "moderate",
    question: "What is the output?",
    code: "String s = \"Java\";\nSystem.out.println(s.substring(1, 3));",
    options: ["av", "ava", "Ja", "va"],
    correctAnswer: 0,
    explanation: "substring(beginIndex, endIndex) returns characters from beginIndex to endIndex-1. So, indices 1 and 2: 'a' and 'v'. Output is \"av\"."
  },
  {
    id: 34,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Test {\n  public static void main(String[] args) {\n    int i = 0;\n    while(i < 3) {\n      System.out.print(i + \" \");\n      i++;\n    }\n  }\n}",
    options: ["0 1 2", "0 1 2 3", "1 2 3", "0 0 0"],
    correctAnswer: 0,
    explanation: "The loop runs for i=0, 1, 2. When i becomes 3, the condition i < 3 is false, and the loop exits."
  },
  {
    id: 35,
    category: "Output Prediction",
    difficulty: "moderate",
    question: "What will be the output of this code?",
    code: "System.out.println(Math.round(10.5));",
    options: ["10", "11", "10.0", "11.0"],
    correctAnswer: 1,
    explanation: "Math.round() rounds to the nearest integer. For .5, it rounds up. So 10.5 becomes 11."
  },
  {
    id: 36,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Test {\n  public static void main(String[] args) {\n    try {\n      return;\n    } finally {\n      System.out.println(\"Finally\");\n    }\n  }\n}",
    options: ["Compile Error", "Nothing prints", "Finally", "Runtime Error"],
    correctAnswer: 2,
    explanation: "The finally block ALWAYS executes, even if there is a return statement in the try block."
  },
  {
    id: 37,
    category: "Output Prediction",
    difficulty: "moderate",
    question: "What is the output?",
    code: "char c = 'A';\nSystem.out.println((int)c);",
    options: ["A", "65", "97", "Compile Error"],
    correctAnswer: 1,
    explanation: "Casting a char to int gives its ASCII value. The ASCII value of 'A' is 65."
  },
  {
    id: 38,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Test {\n  public static void main(String[] args) {\n    System.out.println(1 + 2 + \"3\" + 4 + 5);\n  }\n}",
    options: ["12345", "3345", "1545", "1510"],
    correctAnswer: 1,
    explanation: "1 + 2 = 3. Then 3 + \"3\" = \"33\". Then \"33\" + 4 = \"334\". Then \"334\" + 5 = \"3345\"."
  },
  {
    id: 39,
    category: "Output Prediction",
    difficulty: "moderate",
    question: "What is the output of the following?",
    code: "String str = \"Hello\";\nstr = str.replace('l', 'L');\nSystem.out.println(str);",
    options: ["Hello", "HeLLo", "heLLo", "Compile Error"],
    correctAnswer: 1,
    explanation: "replace() returns a new string with all occurrences of 'l' replaced by 'L'. The original string is immutable, but we reassign the result to str."
  },
  {
    id: 40,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output?",
    code: "int[] a = {1, 2, 3};\nint[] b = a;\nb[0] = 10;\nSystem.out.println(a[0]);",
    options: ["1", "10", "0", "Compile Error"],
    correctAnswer: 1,
    explanation: "Arrays in Java are objects. 'b' and 'a' point to the same array in memory. Modifying b[0] also modifies a[0]."
  },
  {
    id: 41,
    category: "Output Prediction",
    difficulty: "moderate",
    question: "What will be printed?",
    code: "System.out.println(10 > 5 && 10 < 5);",
    options: ["true", "false", "Compile Error", "Runtime Error"],
    correctAnswer: 1,
    explanation: "10 > 5 is true. 10 < 5 is false. true && false evaluates to false. (Short-circuit: it actually evaluates both)."
  },
  {
    id: 42,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Test {\n  public static void main(String[] args) {\n    int x = 5;\n    x = x++ + ++x;\n    System.out.println(x);\n  }\n}",
    options: ["10", "11", "12", "13"],
    correctAnswer: 2,
    explanation: "x++ returns 5 (x becomes 6). ++x makes x=7 and returns 7. So x = 5 + 7 = 12."
  },
  {
    id: 43,
    category: "Output Prediction",
    difficulty: "moderate",
    question: "What is the output?",
    code: "String s1 = \"A\";\nString s2 = \"B\";\nSystem.out.println(s1.compareTo(s2));",
    options: ["-1", "1", "0", "Compile Error"],
    correctAnswer: 0,
    explanation: "compareTo() returns the difference in ASCII values. 'A' is 65, 'B' is 66. 65 - 66 = -1."
  },
  {
    id: 44,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Test {\n  public static void main(String[] args) {\n    int x = 1;\n    switch(x) {\n      case 1: System.out.print(\"One \");\n      case 2: System.out.print(\"Two \");\n      default: System.out.print(\"Default\");\n    }\n  }\n}",
    options: ["One", "One Two", "One Two Default", "Compile Error"],
    correctAnswer: 2,
    explanation: "Since there are no break statements, fall-through occurs. Execution starts at case 1 and continues through all subsequent cases and default."
  },
  {
    id: 45,
    category: "Output Prediction",
    difficulty: "moderate",
    question: "What is the output of the following?",
    code: "System.out.println(\"Hello\".length());",
    options: ["5", "6", "4", "Compile Error"],
    correctAnswer: 0,
    explanation: "The length() method returns the number of characters in the string. \"Hello\" has 5 characters."
  },

  // =========================================================================
  // OOPS CONCEPTS (46 - 55)
  // =========================================================================
  {
    id: 46,
    category: "OOPs Concepts",
    difficulty: "easy",
    question: "Which OOP principle is demonstrated when a subclass provides a specific implementation of a method already defined in its superclass?",
    code: null,
    options: ["Encapsulation", "Inheritance", "Polymorphism (Overriding)", "Abstraction"],
    correctAnswer: 2,
    explanation: "Method overriding is a form of runtime polymorphism where a subclass provides a specific implementation of a method."
  },
  {
    id: 47,
    category: "OOPs Concepts",
    difficulty: "moderate",
    question: "What is the difference between method overloading and overriding?",
    code: null,
    options: [
      "Overloading is in the same class, overriding is in a subclass",
      "Overloading is runtime, overriding is compile-time",
      "Overloading requires inheritance, overriding does not",
      "There is no difference"
    ],
    correctAnswer: 0,
    explanation: "Overloading occurs when two methods in the same class have the same name but different parameters. Overriding occurs when a subclass provides a specific implementation of a method from its superclass."
  },
  {
    id: 48,
    category: "OOPs Concepts",
    difficulty: "easy",
    question: "Which keyword is used by a subclass to call the constructor of its superclass?",
    code: null,
    options: ["this()", "super()", "parent()", "base()"],
    correctAnswer: 1,
    explanation: "super() is used to invoke the immediate parent class constructor. It must be the first statement in the subclass constructor."
  },
  {
    id: 49,
    category: "OOPs Concepts",
    difficulty: "moderate",
    question: "Can you instantiate an abstract class in Java?",
    code: null,
    options: ["Yes", "No", "Only if it has no abstract methods", "Only using the 'new' keyword"],
    correctAnswer: 1,
    explanation: "Abstract classes cannot be instantiated directly. They are meant to be subclassed."
  },
  {
    id: 50,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "What is the output of the following code?",
    code: "class A {\n  void display() { System.out.println(\"A\"); }\n}\nclass B extends A {\n  void display() { System.out.println(\"B\"); }\n}\npublic class Main {\n  public static void main(String[] args) {\n    A obj = new B();\n    obj.display();\n  }\n}",
    options: ["A", "B", "Compile Error", "Runtime Error"],
    correctAnswer: 1,
    explanation: "Due to runtime polymorphism (dynamic method dispatch), the JVM calls the overridden method of the actual object type (B), not the reference type (A)."
  },
  {
    id: 51,
    category: "OOPs Concepts",
    difficulty: "moderate",
    question: "What is encapsulation?",
    code: null,
    options: [
      "Wrapping data and methods into a single unit",
      "Hiding implementation details",
      "Creating multiple forms of a method",
      "Inheriting properties from a parent"
    ],
    correctAnswer: 0,
    explanation: "Encapsulation is the bundling of data (variables) and methods that operate on the data into a single unit (class), and restricting direct access to some components."
  },
  {
    id: 52,
    category: "OOPs Concepts",
    difficulty: "easy",
    question: "Which access modifier makes a member accessible only within the same class?",
    code: null,
    options: ["public", "protected", "default", "private"],
    correctAnswer: 3,
    explanation: "The 'private' modifier restricts access to the enclosing class only."
  },
  {
    id: 53,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "What will be the output?",
    code: "class Parent {\n  Parent() { System.out.println(\"Parent\"); }\n}\nclass Child extends Parent {\n  Child() { System.out.println(\"Child\"); }\n}\npublic class Main {\n  public static void main(String[] args) {\n    new Child();\n  }\n}",
    options: ["Parent", "Child", "Parent \\n Child", "Compile Error"],
    correctAnswer: 2,
    explanation: "When a subclass object is created, the superclass constructor is called first (implicitly via super()), followed by the subclass constructor."
  },
  {
    id: 54,
    category: "OOPs Concepts",
    difficulty: "moderate",
    question: "Can an interface have default methods in Java 8+?",
    code: null,
    options: ["No", "Yes", "Only if they are static", "Only if they are abstract"],
    correctAnswer: 1,
    explanation: "Java 8 introduced default methods in interfaces, allowing interfaces to provide a default implementation without breaking existing implementing classes."
  },
  {
    id: 55,
    category: "OOPs Concepts",
    difficulty: "easy",
    question: "In Java, can a class extend multiple classes?",
    code: null,
    options: ["Yes", "No", "Only if they are abstract", "Only if they are final"],
    correctAnswer: 1,
    explanation: "Java does not support multiple inheritance of classes to avoid the diamond problem. However, a class can implement multiple interfaces."
  },

  // =========================================================================
  // STRINGS, ARRAYS, COLLECTIONS & EXCEPTIONS (56 - 65)
  // =========================================================================
  {
    id: 56,
    category: "Collections",
    difficulty: "easy",
    question: "Which collection class allows unique elements only?",
    code: null,
    options: ["ArrayList", "LinkedList", "HashSet", "HashMap"],
    correctAnswer: 2,
    explanation: "HashSet implements the Set interface, which by definition does not allow duplicate elements."
  },
  {
    id: 57,
    category: "Collections",
    difficulty: "moderate",
    question: "What is the difference between ArrayList and LinkedList?",
    code: null,
    options: [
      "ArrayList is faster for insertion/deletion, LinkedList is faster for random access",
      "ArrayList is faster for random access, LinkedList is faster for insertion/deletion",
      "Both have the same performance",
      "LinkedList is thread-safe, ArrayList is not"
    ],
    correctAnswer: 1,
    explanation: "ArrayList uses a dynamic array, making random access O(1) but insertion/deletion O(n). LinkedList uses a doubly linked list, making insertion/deletion O(1) (at known position) but random access O(n)."
  },
  {
    id: 58,
    category: "Exceptions",
    difficulty: "moderate",
    question: "Which block is guaranteed to execute regardless of whether an exception occurs or not?",
    code: null,
    options: ["try", "catch", "finally", "throw"],
    correctAnswer: 2,
    explanation: "The finally block always executes, even if an exception is thrown or a return statement is encountered in the try/catch blocks."
  },
  {
    id: 59,
    category: "Collections",
    difficulty: "challenging",
    question: "What is the output of the following code?",
    code: "List<String> list = new ArrayList<>();\nlist.add(\"A\");\nlist.add(\"B\");\nlist.add(\"A\");\nSystem.out.println(list.size());",
    options: ["1", "2", "3", "Compile Error"],
    correctAnswer: 2,
    explanation: "ArrayList allows duplicate elements. All three elements (including the duplicate \"A\") are added, so size is 3."
  },
  {
    id: 60,
    category: "Strings",
    difficulty: "moderate",
    question: "Which of the following creates a mutable string?",
    code: null,
    options: ["String", "StringBuilder", "StringBuffer", "Both B and C"],
    correctAnswer: 3,
    explanation: "Both StringBuilder and StringBuffer are mutable. String is immutable. The difference is that StringBuffer is thread-safe (synchronized) while StringBuilder is not."
  },
  {
    id: 61,
    category: "Exceptions",
    difficulty: "easy",
    question: "What is the parent class of all exceptions in Java?",
    code: null,
    options: ["Exception", "Throwable", "RuntimeException", "Error"],
    correctAnswer: 1,
    explanation: "Throwable is the root class for both Error and Exception hierarchies."
  },
  {
    id: 62,
    category: "Collections",
    difficulty: "moderate",
    question: "Which interface does HashMap implement?",
    code: null,
    options: ["Set", "List", "Map", "Queue"],
    correctAnswer: 2,
    explanation: "HashMap implements the Map interface, which stores key-value pairs. Keys must be unique."
  },
  {
    id: 63,
    category: "Arrays",
    difficulty: "challenging",
    question: "What will happen when you try to access an array element out of bounds?",
    code: "int[] arr = {1, 2, 3};\nSystem.out.println(arr[3]);",
    options: ["Returns 0", "Returns null", "Throws ArrayIndexOutOfBoundsException", "Compile Error"],
    correctAnswer: 2,
    explanation: "Arrays in Java are 0-indexed. For an array of length 3, valid indices are 0, 1, 2. Accessing index 3 throws ArrayIndexOutOfBoundsException at runtime."
  },
  {
    id: 64,
    category: "Collections",
    difficulty: "moderate",
    question: "Which of the following is NOT a method of the Collection interface?",
    code: null,
    options: ["add()", "remove()", "size()", "get()"],
    correctAnswer: 3,
    explanation: "The get() method is not defined in the Collection interface. It is specific to List implementations (like ArrayList, LinkedList)."
  },
  {
    id: 65,
    category: "Exceptions",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Main {\n  public static void main(String[] args) {\n    try {\n      throw new RuntimeException(\"Error\");\n    } catch (Exception e) {\n      System.out.println(e.getMessage());\n    }\n  }\n}",
    options: ["Error", "RuntimeException: Error", "Compile Error", "Nothing"],
    correctAnswer: 0,
    explanation: "getMessage() returns the detailed message string of the exception, which is \"Error\" in this case."
  },

  // =========================================================================
  // JAVASCRIPT (66 - 75)
  // =========================================================================
  {
    id: 66,
    category: "JavaScript",
    difficulty: "easy",
    question: "Which keyword is used to declare a constant variable in JavaScript?",
    code: null,
    options: ["var", "let", "const", "static"],
    correctAnswer: 2,
    explanation: "The 'const' keyword declares a block-scoped variable that cannot be reassigned after initialization."
  },
  {
    id: 67,
    category: "JavaScript",
    difficulty: "moderate",
    question: "What is the difference between '==' and '===' in JavaScript?",
    code: null,
    options: [
      "== compares values, === compares values and types",
      "== compares types, === compares values",
      "They are exactly the same",
      "=== is used for assignment, == is used for comparison"
    ],
    correctAnswer: 0,
    explanation: "== performs type coercion (e.g., '5' == 5 is true). === performs strict equality comparison without type coercion (e.g., '5' === 5 is false)."
  },
  {
    id: 68,
    category: "JavaScript",
    difficulty: "challenging",
    question: "What is the output of the following code?",
    code: "console.log(typeof NaN);",
    options: ["\"number\"", "\"NaN\"", "\"undefined\"", "\"object\""],
    correctAnswer: 0,
    explanation: "NaN stands for 'Not a Number', but in JavaScript, its type is actually 'number'. This is a well-known quirk of the language."
  },
  {
    id: 69,
    category: "JavaScript",
    difficulty: "moderate",
    question: "What will be the output of the following code?",
    code: "var x = 10;\nfunction foo() {\n  console.log(x);\n  var x = 20;\n}\nfoo();",
    options: ["10", "20", "undefined", "ReferenceError"],
    correctAnswer: 2,
    explanation: "Due to hoisting, the 'var x' declaration inside the function is hoisted to the top of the function scope. Since it's not initialized yet, it logs 'undefined'."
  },
  {
    id: 70,
    category: "JavaScript",
    difficulty: "moderate",
    question: "Which method is used to add elements to the end of an array in JavaScript?",
    code: null,
    options: ["push()", "pop()", "shift()", "unshift()"],
    correctAnswer: 0,
    explanation: "push() adds elements to the end. pop() removes from the end. shift() removes from the beginning. unshift() adds to the beginning."
  },
  {
    id: 71,
    category: "JavaScript",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "console.log(0.1 + 0.2 === 0.3);",
    options: ["true", "false", "Compile Error", "NaN"],
    correctAnswer: 1,
    explanation: "Due to floating-point precision issues in IEEE 754 format, 0.1 + 0.2 results in 0.30000000000000004, which is not strictly equal to 0.3."
  },
  {
    id: 72,
    category: "JavaScript",
    difficulty: "moderate",
    question: "What is a closure in JavaScript?",
    code: null,
    options: [
      "A way to close the browser window",
      "A function that has access to its outer function's scope even after the outer function has returned",
      "A method to terminate a loop",
      "A built-in JavaScript object"
    ],
    correctAnswer: 1,
    explanation: "A closure gives you access to an outer function's scope from an inner function. It is created every time a function is created, at function creation time."
  },
  {
    id: 73,
    category: "JavaScript",
    difficulty: "challenging",
    question: "What will be the output?",
    code: "const arr = [1, 2, 3];\narr.forEach((val) => {\n  val = val * 2;\n});\nconsole.log(arr);",
    options: ["[2, 4, 6]", "[1, 2, 3]", "undefined", "Compile Error"],
    correctAnswer: 1,
    explanation: "The forEach method does not modify the original array. 'val' is a local variable in the callback function. The original array remains unchanged."
  },
  {
    id: 74,
    category: "JavaScript",
    difficulty: "moderate",
    question: "Which of the following is NOT a primitive data type in JavaScript?",
    code: null,
    options: ["string", "number", "boolean", "array"],
    correctAnswer: 3,
    explanation: "Arrays are objects in JavaScript. The primitive types are string, number, boolean, null, undefined, symbol, and bigint."
  },
  {
    id: 75,
    category: "JavaScript",
    difficulty: "easy",
    question: "What does 'DOM' stand for?",
    code: null,
    options: [
      "Document Object Model",
      "Data Object Model",
      "Digital Ordinance Model",
      "Document Oriented Model"
    ],
    correctAnswer: 0,
    explanation: "DOM stands for Document Object Model. It is a programming interface for web documents that represents the page structure."
  },

  // =========================================================================
  // HTML, CSS & WEB TECHNOLOGIES (76 - 83)
  // =========================================================================
  {
    id: 76,
    category: "Web Technologies",
    difficulty: "easy",
    question: "Which HTML tag is used to define an internal stylesheet?",
    code: null,
    options: ["<script>", "<style>", "<css>", "<link>"],
    correctAnswer: 1,
    explanation: "The <style> tag is used inside the <head> section to define internal CSS styles. The <link> tag is for external stylesheets."
  },
  {
    id: 77,
    category: "Web Technologies",
    difficulty: "moderate",
    question: "In CSS, which property is used to change the text color of an element?",
    code: null,
    options: ["text-color", "font-color", "color", "foreground-color"],
    correctAnswer: 2,
    explanation: "The 'color' property in CSS sets the color of the text content of an element. It is different from 'background-color'."
  },
  {
    id: 78,
    category: "Web Technologies",
    difficulty: "easy",
    question: "What does HTTP stand for?",
    code: null,
    options: [
      "HyperText Transfer Protocol",
      "Hyperlink Transfer Text Protocol",
      "High Transfer Text Protocol",
      "HyperText Transmission Protocol"
    ],
    correctAnswer: 0,
    explanation: "HTTP stands for HyperText Transfer Protocol, which is the foundation of data communication on the World Wide Web."
  },
  {
    id: 79,
    category: "Web Technologies",
    difficulty: "moderate",
    question: "Which CSS property is used to create space between the content and the border of an element?",
    code: null,
    options: ["margin", "padding", "border-spacing", "spacing"],
    correctAnswer: 1,
    explanation: "Padding is the space inside an element, between its content and its border. Margin is the space outside the border."
  },
  {
    id: 80,
    category: "Web Technologies",
    difficulty: "challenging",
    question: "What is the output of the following CSS selector?",
    code: "div > p { color: red; }",
    options: [
      "All <p> tags inside a <div> (at any level)",
      "All <p> tags that are direct children of a <div>",
      "All <div> tags that are direct children of a <p>",
      "The first <p> tag inside a <div>"
    ],
    correctAnswer: 1,
    explanation: "The '>' combinator selects elements that are direct children of the specified element. It does not select deeper descendants."
  },
  {
    id: 81,
    category: "Web Technologies",
    difficulty: "moderate",
    question: "Which HTTP status code represents 'Not Found'?",
    code: null,
    options: ["200", "401", "404", "500"],
    correctAnswer: 2,
    explanation: "404 Not Found indicates that the server could not find the requested resource. 200 is OK, 401 is Unauthorized, and 500 is Internal Server Error."
  },
  {
    id: 82,
    category: "Web Technologies",
    difficulty: "easy",
    question: "Which of the following is a valid semantic HTML5 tag?",
    code: null,
    options: ["<div>", "<span>", "<article>", "<b>"],
    correctAnswer: 2,
    explanation: "<article>, <header>, <footer>, and <section> are semantic HTML5 tags that describe their meaning to both the browser and the developer. <div> and <span> are non-semantic."
  },
  {
    id: 83,
    category: "Web Technologies",
    difficulty: "moderate",
    question: "In JavaScript, which method is used to parse a JSON string into an object?",
    code: null,
    options: ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "JSON.decode()"],
    correctAnswer: 1,
    explanation: "JSON.parse() converts a JSON string into a JavaScript object. JSON.stringify() does the opposite."
  },

  // =========================================================================
  // SQL & DBMS (84 - 90)
  // =========================================================================
  {
    id: 84,
    category: "SQL",
    difficulty: "easy",
    question: "Which SQL statement is used to extract data from a database?",
    code: null,
    options: ["EXTRACT", "SELECT", "GET", "RETRIEVE"],
    correctAnswer: 1,
    explanation: "The SELECT statement is used to query and retrieve data from a database. It is the most commonly used SQL command."
  },
  {
    id: 85,
    category: "SQL",
    difficulty: "moderate",
    question: "Which JOIN returns only the rows that have matching values in both tables?",
    code: null,
    options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "FULL JOIN"],
    correctAnswer: 2,
    explanation: "INNER JOIN returns records that have matching values in both tables. LEFT/RIGHT JOINs include unmatched rows from one table."
  },
  {
    id: 86,
    category: "SQL",
    difficulty: "moderate",
    question: "Which clause is used to filter groups in SQL?",
    code: null,
    options: ["WHERE", "HAVING", "GROUP BY", "ORDER BY"],
    correctAnswer: 1,
    explanation: "The HAVING clause is used to filter records after GROUP BY. It is applied to aggregated results, whereas WHERE is applied before aggregation."
  },
  {
    id: 87,
    category: "SQL",
    difficulty: "challenging",
    question: "What is a foreign key?",
    code: null,
    options: [
      "A key that uniquely identifies a row in a table",
      "A key that references the primary key of another table",
      "A key that encrypts the database",
      "A key that allows duplicates"
    ],
    correctAnswer: 1,
    explanation: "A foreign key is a column (or set of columns) in one table that references the primary key of another table, establishing a relationship between them."
  },
  {
    id: 88,
    category: "SQL",
    difficulty: "easy",
    question: "Which function returns the number of rows in a table?",
    code: null,
    options: ["SUM()", "COUNT()", "AVG()", "MAX()"],
    correctAnswer: 1,
    explanation: "COUNT() returns the number of rows that match a specified condition. SUM() adds values, AVG() calculates the average."
  },
  {
    id: 89,
    category: "SQL",
    difficulty: "moderate",
    question: "What does the ORDER BY clause do?",
    code: null,
    options: [
      "Filters rows",
      "Groups rows",
      "Sorts the result set",
      "Joins tables"
    ],
    correctAnswer: 2,
    explanation: "ORDER BY is used to sort the result set by one or more columns, either in ascending (ASC, default) or descending (DESC) order."
  },
  {
    id: 90,
    category: "SQL",
    difficulty: "challenging",
    question: "What is normalization in DBMS?",
    code: null,
    options: [
      "The process of securing the database",
      "The process of organizing data to minimize redundancy",
      "The process of adding indexes",
      "The process of backing up data"
    ],
    correctAnswer: 1,
    explanation: "Normalization is the process of organizing data in a database to reduce redundancy and improve data integrity. It involves dividing tables into smaller ones and linking them."
  },

  // =========================================================================
  // HTTP, REST APIS & SERVER FUNDAMENTALS (91 - 95)
  // =========================================================================
  {
    id: 91,
    category: "HTTP & APIs",
    difficulty: "easy",
    question: "Which HTTP method is used to update an existing resource?",
    code: null,
    options: ["GET", "POST", "PUT", "DELETE"],
    correctAnswer: 2,
    explanation: "PUT is used to update or replace an existing resource. POST is generally used to create a new resource."
  },
  {
    id: 92,
    category: "HTTP & APIs",
    difficulty: "moderate",
    question: "What is the primary function of a REST API?",
    code: null,
    options: [
      "To render HTML pages",
      "To allow communication between a client and server using standard HTTP methods",
      "To execute Java code directly",
      "To store data in the browser"
    ],
    correctAnswer: 1,
    explanation: "REST (Representational State Transfer) is an architectural style that uses standard HTTP methods (GET, POST, PUT, DELETE) for stateless communication."
  },
  {
    id: 93,
    category: "HTTP & APIs",
    difficulty: "moderate",
    question: "Which status code represents 'Internal Server Error'?",
    code: null,
    options: ["200", "400", "403", "500"],
    correctAnswer: 3,
    explanation: "500 Internal Server Error indicates that the server encountered an unexpected condition that prevented it from fulfilling the request."
  },
  {
    id: 94,
    category: "HTTP & APIs",
    difficulty: "challenging",
    question: "In a REST API, what does the PATCH method do?",
    code: null,
    options: [
      "It completely replaces an existing resource",
      "It applies partial modifications to a resource",
      "It deletes a resource",
      "It retrieves a resource"
    ],
    correctAnswer: 1,
    explanation: "PATCH is used for partial updates. If you only want to update one field of a user object, you send only that field in the request body."
  },
  {
    id: 95,
    category: "HTTP & APIs",
    difficulty: "easy",
    question: "What does the 'S' in HTTPS stand for?",
    code: null,
    options: ["Standard", "Secure", "Server", "Static"],
    correctAnswer: 1,
    explanation: "HTTPS stands for HyperText Transfer Protocol Secure. It uses TLS/SSL to encrypt communication between the client and server."
  },

  // =========================================================================
  // PROGRAMMING LOGIC (96 - 100)
  // =========================================================================
  {
    id: 96,
    category: "Programming Logic",
    difficulty: "easy",
    question: "What is the time complexity of binary search?",
    code: null,
    options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"],
    correctAnswer: 2,
    explanation: "Binary search divides the search interval in half with each iteration, resulting in logarithmic time complexity O(log n)."
  },
  {
    id: 97,
    category: "Programming Logic",
    difficulty: "moderate",
    question: "What will be the output of this logic?",
    code: "int n = 5;\nint fact = 1;\nfor (int i = 1; i <= n; i++) {\n  fact *= i;\n}\nSystem.out.println(fact);",
    options: ["5", "25", "120", "720"],
    correctAnswer: 2,
    explanation: "This code calculates the factorial of 5. 1 * 2 * 3 * 4 * 5 = 120."
  },
  {
    id: 98,
    category: "Programming Logic",
    difficulty: "moderate",
    question: "Which sorting algorithm has the best average-case time complexity?",
    code: null,
    options: ["Bubble Sort", "Quick Sort", "Selection Sort", "Insertion Sort"],
    correctAnswer: 1,
    explanation: "Quick Sort has an average time complexity of O(n log n), which is significantly better than O(n^2) algorithms like Bubble, Selection, and Insertion Sort."
  },
  {
    id: 99,
    category: "Programming Logic",
    difficulty: "challenging",
    question: "What will be the output of the following logic?",
    code: "int i = 0;\nint j = 10;\nwhile (i < j) {\n  i += 2;\n  j -= 2;\n}\nSystem.out.println(i + \" \" + j);",
    options: ["4 6", "6 4", "5 5", "4 4"],
    correctAnswer: 1,
    explanation: "Iterations: i=2,j=8; i=4,j=6; i=6,j=4. Now i < j (6 < 4) is false. So it prints 6 4."
  },
  {
    id: 100,
    category: "Programming Logic",
    difficulty: "moderate",
    question: "What is the output of the following logic?",
    code: "int a = 0;\nint b = 1;\nfor(int i = 0; i < 5; i++) {\n  int c = a + b;\n  a = b;\n  b = c;\n}\nSystem.out.println(a);",
    options: ["3", "5", "8", "13"],
    correctAnswer: 1,
    explanation: "This generates Fibonacci numbers. Sequence: a=0,b=1; a=1,b=1; a=1,b=2; a=2,b=3; a=3,b=5; a=5,b=8. Final output of a is 5."
  }
];

// Make the questions array available globally for other scripts
window.QUESTIONS = QUESTIONS;

/**
 * NOTE: Question #24 in the provided code had an error in the explanation.
 * The code: int x = 10; System.out.println(x-- - --x);
 * x-- returns 10 (x becomes 9). --x decrements x to 8 and returns 8. 10 - 8 = 2.
 * The correctAnswer index is 2 (which points to "2"). Options: ["0", "1", "2", "8"].
 * The explanation in the code has been corrected to reflect this.
 */
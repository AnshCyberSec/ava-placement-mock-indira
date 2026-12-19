/**
 * PROJECT INDIRA - QUESTION BANK (60 Questions - CHALLENGING/HARD)
 * Java Developer – Campus Placement Mock Assessment
 */

const QUESTIONS = [
  // =========================================================================
  // CORE JAVA (1 - 10)
  // =========================================================================
  {
    id: 1,
    category: "Core Java",
    difficulty: "challenging",
    question: "What is the output of the following code?",
    code: "public class Test {\n  public static void main(String[] args) {\n    String s1 = \"Hello\";\n    String s2 = new String(\"Hello\");\n    System.out.println(s1 == s2);\n    System.out.println(s1.equals(s2));\n  }\n}",
    options: ["true true", "true false", "false true", "false false"],
    correctAnswer: 2,
    explanation: "s1 is created in the String Pool. s2 is created in the Heap memory using 'new'. == compares references (false), while .equals() compares actual content (true)."
  },
  {
    id: 2,
    category: "Core Java",
    difficulty: "challenging",
    question: "What will happen when you try to compile and run this code?",
    code: "public class Main {\n  public static void main(String[] args) {\n    int x = 5;\n    if (x) {\n      System.out.println(\"True\");\n    }\n  }\n}",
    options: ["It prints True", "Compile-time error", "Runtime exception", "It prints nothing"],
    correctAnswer: 1,
    explanation: "In Java, the condition inside an 'if' statement must be a boolean. An int cannot be implicitly converted to boolean, leading to a compile-time error."
  },
  {
    id: 3,
    category: "Core Java",
    difficulty: "challenging",
    question: "What is the output of the following code?",
    code: "int a = 10;\nint b = a++ + ++a;\nSystem.out.println(b);",
    options: ["20", "21", "22", "23"],
    correctAnswer: 2,
    explanation: "a++ (returns 10, a becomes 11) + ++a (a becomes 12, returns 12). So, 10 + 12 = 22."
  },
  {
    id: 4,
    category: "Core Java",
    difficulty: "challenging",
    question: "What will be the output of this code?",
    code: "public class Test {\n  static int x = 10;\n  static { x = 20; }\n  public static void main(String[] args) {\n    System.out.println(x);\n  }\n}",
    options: ["10", "20", "0", "Compile Error"],
    correctAnswer: 1,
    explanation: "Static blocks are executed before the main method. Here, the static block changes the value of x to 20."
  },
  {
    id: 5,
    category: "Core Java",
    difficulty: "challenging",
    question: "What will be the output of this code?",
    code: "System.out.println(10 + 20 + \"Hello\" + 10 + 20);",
    options: ["1020Hello1020", "30Hello1020", "1020Hello30", "30Hello30"],
    correctAnswer: 1,
    explanation: "Evaluation happens left to right. 10 + 20 = 30. Then 30 + \"Hello\" becomes \"30Hello\". Then string concatenation happens: \"30Hello10\" + 20 = \"30Hello1020\"."
  },
  {
    id: 6,
    category: "Core Java",
    difficulty: "challenging",
    question: "Which of the following is a checked exception?",
    code: null,
    options: ["NullPointerException", "ArrayIndexOutOfBoundsException", "IOException", "ArithmeticException"],
    correctAnswer: 2,
    explanation: "IOException and its subclasses are checked exceptions. They must be either caught or declared in the method signature. The others are unchecked (RuntimeExceptions)."
  },
  {
    id: 7,
    category: "Core Java",
    difficulty: "challenging",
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
    id: 8,
    category: "Core Java",
    difficulty: "challenging",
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
    id: 10,
    category: "Core Java",
    difficulty: "challenging",
    question: "What is the output of the following code?",
    code: "int x = 10;\nSystem.out.println(x++ + ++x);",
    options: ["20", "21", "22", "23"],
    correctAnswer: 2,
    explanation: "x++ returns 10 (post-increment, x becomes 11). Then ++x increments x to 12 and returns 12 (pre-increment). So, 10 + 12 = 22."
  },

  // =========================================================================
  // OUTPUT PREDICTION (11 - 30)
  // =========================================================================
  {
    id: 11,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Main {\n  public static void main(String[] args) {\n    try {\n      int a = 10 / 0;\n    } catch (Exception e) {\n      System.out.println(\"Exception caught\");\n    } finally {\n      System.out.println(\"Finally block\");\n    }\n  }\n}",
    options: ["Exception caught", "Finally block", "Exception caught \\n Finally block", "Compile Error"],
    correctAnswer: 2,
    explanation: "An ArithmeticException is thrown. It is caught by the catch block, which prints the first line. The finally block ALWAYS executes, printing the second line."
  },
  {
    id: 12,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of the following code?",
    code: "int x = 10;\nSystem.out.println(x-- - --x);",
    options: ["0", "1", "2", "8"],
    correctAnswer: 2,
    explanation: "x-- returns 10 (x becomes 9). Then --x decrements x to 8 and returns 8. So, 10 - 8 = 2."
  },
  {
    id: 13,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "Integer i1 = 127;\nInteger i2 = 127;\nSystem.out.println(i1 == i2);\nInteger i3 = 128;\nInteger i4 = 128;\nSystem.out.println(i3 == i4);",
    options: ["true true", "true false", "false true", "false false"],
    correctAnswer: 1,
    explanation: "Integer caching in Java caches values from -128 to 127. So i1 and i2 point to the same cached object (true). i3 and i4 are outside this range, so new objects are created (false)."
  },
  {
    id: 14,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What will be the output?",
    code: "public class Test {\n  public static void main(String[] args) {\n    StringBuilder sb = new StringBuilder(\"Hello\");\n    sb.append(\" World\");\n    System.out.println(sb);\n  }\n}",
    options: ["Hello", "Hello World", "Compile Error", "Runtime Error"],
    correctAnswer: 1,
    explanation: "StringBuilder is mutable. append() modifies the same object and adds \" World\" to it. So it prints \"Hello World\"."
  },
  {
    id: 15,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Test {\n  public static void main(String[] args) {\n    System.out.println(10 == 10.0);\n  }\n}",
    options: ["true", "false", "Compile Error", "Runtime Error"],
    correctAnswer: 0,
    explanation: "When comparing int and double with ==, the int is promoted to double. 10 becomes 10.0, so 10.0 == 10.0 is true."
  },
  {
    id: 16,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Main {\n  public static void main(String[] args) {\n    int x = 10;\n    System.out.println(x > 5 ? \"A\" : x < 5 ? \"B\" : \"C\");\n  }\n}",
    options: ["A", "B", "C", "Compile Error"],
    correctAnswer: 0,
    explanation: "The ternary operator is right-associative. x > 5 is true, so it returns \"A\". The else part is not evaluated."
  },
  {
    id: 17,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Test {\n  public static void main(String[] args) {\n    int i = 0;\n    while(i < 3) {\n      System.out.print(i + \" \");\n      i++;\n    }\n  }\n}",
    options: ["0 1 2", "0 1 2 3", "1 2 3", "0 0 0"],
    correctAnswer: 0,
    explanation: "The loop runs for i=0, 1, 2. When i becomes 3, the condition i < 3 is false, and the loop exits."
  },
  {
    id: 18,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Test {\n  public static void main(String[] args) {\n    try {\n      return;\n    } finally {\n      System.out.println(\"Finally\");\n    }\n  }\n}",
    options: ["Compile Error", "Nothing prints", "Finally", "Runtime Error"],
    correctAnswer: 2,
    explanation: "The finally block ALWAYS executes, even if there is a return statement in the try block."
  },
  {
    id: 19,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Test {\n  public static void main(String[] args) {\n    System.out.println(1 + 2 + \"3\" + 4 + 5);\n  }\n}",
    options: ["12345", "3345", "1545", "1510"],
    correctAnswer: 1,
    explanation: "1 + 2 = 3. Then 3 + \"3\" = \"33\". Then \"33\" + 4 = \"334\". Then \"334\" + 5 = \"3345\"."
  },
  {
    id: 20,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output?",
    code: "int[] a = {1, 2, 3};\nint[] b = a;\nb[0] = 10;\nSystem.out.println(a[0]);",
    options: ["1", "10", "0", "Compile Error"],
    correctAnswer: 1,
    explanation: "Arrays in Java are objects. 'b' and 'a' point to the same array in memory. Modifying b[0] also modifies a[0]."
  },
  {
    id: 21,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Test {\n  public static void main(String[] args) {\n    int x = 5;\n    x = x++ + ++x;\n    System.out.println(x);\n  }\n}",
    options: ["10", "11", "12", "13"],
    correctAnswer: 2,
    explanation: "x++ returns 5 (x becomes 6). ++x makes x=7 and returns 7. So x = 5 + 7 = 12."
  },
  {
    id: 22,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Test {\n  public static void main(String[] args) {\n    int x = 1;\n    switch(x) {\n      case 1: System.out.print(\"One \");\n      case 2: System.out.print(\"Two \");\n      default: System.out.print(\"Default\");\n    }\n  }\n}",
    options: ["One", "One Two", "One Two Default", "Compile Error"],
    correctAnswer: 2,
    explanation: "Since there are no break statements, fall-through occurs. Execution starts at case 1 and continues through all subsequent cases and default."
  },
  {
    id: 23,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "String s1 = \"Java\";\nString s2 = \"Java\";\nSystem.out.println(s1 == s2);",
    options: ["true", "false", "Compile Error", "Runtime Exception"],
    correctAnswer: 0,
    explanation: "Both s1 and s2 point to the same string literal in the String Pool. Therefore, their references are equal, and == returns true."
  },
  {
    id: 24,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of the following code?",
    code: "String s = \"Hello\";\ns.concat(\" World\");\nSystem.out.println(s);",
    options: ["Hello World", "Hello", "World", "Compile Error"],
    correctAnswer: 1,
    explanation: "Strings in Java are immutable. The concat() method returns a new string but does not modify the original. So, 's' remains \"Hello\"."
  },
  {
    id: 25,
    category: "Output Prediction",
    difficulty: "challenging",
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
    question: "What is the output of the following code?",
    code: "String str = null;\nSystem.out.println(str);",
    options: ["null", "NullPointerException", "Compile Error", "Nothing"],
    correctAnswer: 0,
    explanation: "Printing a null reference using System.out.println prints the string 'null'. It doesn't throw NPE because println handles null."
  },
  {
    id: 27,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Test {\n  public static void main(String[] args) {\n    System.out.println(Math.round(10.5));\n  }\n}",
    options: ["10", "11", "10.0", "11.0"],
    correctAnswer: 1,
    explanation: "Math.round() rounds to the nearest integer. For .5, it rounds up. So 10.5 becomes 11."
  },
  {
    id: 28,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output of the following?",
    code: "char c = 'A';\nSystem.out.println((int)c);",
    options: ["A", "65", "97", "Compile Error"],
    correctAnswer: 1,
    explanation: "Casting a char to int gives its ASCII value. The ASCII value of 'A' is 65."
  },
  {
    id: 29,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What is the output?",
    code: "String s1 = \"A\";\nString s2 = \"B\";\nSystem.out.println(s1.compareTo(s2));",
    options: ["-1", "1", "0", "Compile Error"],
    correctAnswer: 0,
    explanation: "compareTo() returns the difference in ASCII values. 'A' is 65, 'B' is 66. 65 - 66 = -1."
  },
  {
    id: 30,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "What will be printed?",
    code: "System.out.println(\"5\" + 2 + 3);",
    options: ["10", "523", "55", "Compile Error"],
    correctAnswer: 1,
    explanation: "First, \"5\" + 2 becomes \"52\" (String concatenation). Then \"52\" + 3 becomes \"523\"."
  },

  // =========================================================================
  // OOPS CONCEPTS (31 - 40)
  // =========================================================================
  {
    id: 31,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "What is the output of the following code?",
    code: "class A {\n  void display() { System.out.println(\"A\"); }\n}\nclass B extends A {\n  void display() { System.out.println(\"B\"); }\n}\npublic class Main {\n  public static void main(String[] args) {\n    A obj = new B();\n    obj.display();\n  }\n}",
    options: ["A", "B", "Compile Error", "Runtime Error"],
    correctAnswer: 1,
    explanation: "Due to runtime polymorphism (dynamic method dispatch), the JVM calls the overridden method of the actual object type (B), not the reference type (A)."
  },
  {
    id: 32,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "What will be the output?",
    code: "class Parent {\n  Parent() { System.out.println(\"Parent\"); }\n}\nclass Child extends Parent {\n  Child() { System.out.println(\"Child\"); }\n}\npublic class Main {\n  public static void main(String[] args) {\n    new Child();\n  }\n}",
    options: ["Parent", "Child", "Parent \\n Child", "Compile Error"],
    correctAnswer: 2,
    explanation: "When a subclass object is created, the superclass constructor is called first (implicitly via super()), followed by the subclass constructor."
  },
  {
    id: 33,
    category: "OOPs Concepts",
    difficulty: "challenging",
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
    id: 34,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "Can you instantiate an abstract class in Java?",
    code: null,
    options: ["Yes", "No", "Only if it has no abstract methods", "Only using the 'new' keyword"],
    correctAnswer: 1,
    explanation: "Abstract classes cannot be instantiated directly. They are meant to be subclassed."
  },
  {
    id: 35,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "Can an interface have default methods in Java 8+?",
    code: null,
    options: ["No", "Yes", "Only if they are static", "Only if they are abstract"],
    correctAnswer: 1,
    explanation: "Java 8 introduced default methods in interfaces, allowing interfaces to provide a default implementation without breaking existing implementing classes."
  },
  {
    id: 36,
    category: "OOPs Concepts",
    difficulty: "challenging",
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
    id: 37,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "Which OOP principle is demonstrated when a subclass provides a specific implementation of a method already defined in its superclass?",
    code: null,
    options: ["Encapsulation", "Inheritance", "Polymorphism (Overriding)", "Abstraction"],
    correctAnswer: 2,
    explanation: "Method overriding is a form of runtime polymorphism where a subclass provides a specific implementation of a method."
  },
  {
    id: 38,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "In Java, can a class extend multiple classes?",
    code: null,
    options: ["Yes", "No", "Only if they are abstract", "Only if they are final"],
    correctAnswer: 1,
    explanation: "Java does not support multiple inheritance of classes to avoid the diamond problem. However, a class can implement multiple interfaces."
  },
  {
    id: 39,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "Which keyword is used by a subclass to call the constructor of its superclass?",
    code: null,
    options: ["this()", "super()", "parent()", "base()"],
    correctAnswer: 1,
    explanation: "super() is used to invoke the immediate parent class constructor. It must be the first statement in the subclass constructor."
  },
  {
    id: 40,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "Which access modifier makes a member accessible only within the same class?",
    code: null,
    options: ["public", "protected", "default", "private"],
    correctAnswer: 3,
    explanation: "The 'private' modifier restricts access to the enclosing class only."
  },

  // =========================================================================
  // COLLECTIONS, STRINGS, ARRAYS & EXCEPTIONS (41 - 48)
  // =========================================================================
  {
    id: 41,
    category: "Collections",
    difficulty: "challenging",
    question: "What is the output of the following code?",
    code: "List<String> list = new ArrayList<>();\nlist.add(\"A\");\nlist.add(\"B\");\nlist.add(\"A\");\nSystem.out.println(list.size());",
    options: ["1", "2", "3", "Compile Error"],
    correctAnswer: 2,
    explanation: "ArrayList allows duplicate elements. All three elements (including the duplicate \"A\") are added, so size is 3."
  },
  {
    id: 42,
    category: "Collections",
    difficulty: "challenging",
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
    id: 43,
    category: "Strings",
    difficulty: "challenging",
    question: "Which of the following creates a mutable string?",
    code: null,
    options: ["String", "StringBuilder", "StringBuffer", "Both B and C"],
    correctAnswer: 3,
    explanation: "Both StringBuilder and StringBuffer are mutable. String is immutable. The difference is that StringBuffer is thread-safe (synchronized) while StringBuilder is not."
  },
  {
    id: 44,
    category: "Arrays",
    difficulty: "challenging",
    question: "What will happen when you try to access an array element out of bounds?",
    code: "int[] arr = {1, 2, 3};\nSystem.out.println(arr[3]);",
    options: ["Returns 0", "Returns null", "Throws ArrayIndexOutOfBoundsException", "Compile Error"],
    correctAnswer: 2,
    explanation: "Arrays in Java are 0-indexed. For an array of length 3, valid indices are 0, 1, 2. Accessing index 3 throws ArrayIndexOutOfBoundsException at runtime."
  },
  {
    id: 45,
    category: "Exceptions",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "public class Main {\n  public static void main(String[] args) {\n    try {\n      throw new RuntimeException(\"Error\");\n    } catch (Exception e) {\n      System.out.println(e.getMessage());\n    }\n  }\n}",
    options: ["Error", "RuntimeException: Error", "Compile Error", "Nothing"],
    correctAnswer: 0,
    explanation: "getMessage() returns the detailed message string of the exception, which is \"Error\" in this case."
  },
  {
    id: 46,
    category: "Collections",
    difficulty: "challenging",
    question: "Which of the following is NOT a method of the Collection interface?",
    code: null,
    options: ["add()", "remove()", "size()", "get()"],
    correctAnswer: 3,
    explanation: "The get() method is not defined in the Collection interface. It is specific to List implementations (like ArrayList, LinkedList)."
  },
  {
    id: 47,
    category: "Collections",
    difficulty: "challenging",
    question: "Which collection class allows unique elements only?",
    code: null,
    options: ["ArrayList", "LinkedList", "HashSet", "HashMap"],
    correctAnswer: 2,
    explanation: "HashSet implements the Set interface, which by definition does not allow duplicate elements."
  },
  {
    id: 48,
    category: "Exceptions",
    difficulty: "challenging",
    question: "Which block is guaranteed to execute regardless of whether an exception occurs or not?",
    code: null,
    options: ["try", "catch", "finally", "throw"],
    correctAnswer: 2,
    explanation: "The finally block always executes, even if an exception is thrown or a return statement is encountered in the try/catch blocks."
  },

  // =========================================================================
  // JAVASCRIPT (49 - 56)
  // =========================================================================
  {
    id: 49,
    category: "JavaScript",
    difficulty: "challenging",
    question: "What is the output of the following code?",
    code: "console.log(typeof NaN);",
    options: ["\"number\"", "\"NaN\"", "\"undefined\"", "\"object\""],
    correctAnswer: 0,
    explanation: "NaN stands for 'Not a Number', but in JavaScript, its type is actually 'number'. This is a well-known quirk of the language."
  },
  {
    id: 50,
    category: "JavaScript",
    difficulty: "challenging",
    question: "What is the output of this code?",
    code: "console.log(0.1 + 0.2 === 0.3);",
    options: ["true", "false", "Compile Error", "NaN"],
    correctAnswer: 1,
    explanation: "Due to floating-point precision issues in IEEE 754 format, 0.1 + 0.2 results in 0.30000000000000004, which is not strictly equal to 0.3."
  },
  {
    id: 51,
    category: "JavaScript",
    difficulty: "challenging",
    question: "What will be the output?",
    code: "const arr = [1, 2, 3];\narr.forEach((val) => {\n  val = val * 2;\n});\nconsole.log(arr);",
    options: ["[2, 4, 6]", "[1, 2, 3]", "undefined", "Compile Error"],
    correctAnswer: 1,
    explanation: "The forEach method does not modify the original array. 'val' is a local variable in the callback function. The original array remains unchanged."
  },
  {
    id: 52,
    category: "JavaScript",
    difficulty: "challenging",
    question: "What will be the output of the following code?",
    code: "var x = 10;\nfunction foo() {\n  console.log(x);\n  var x = 20;\n}\nfoo();",
    options: ["10", "20", "undefined", "ReferenceError"],
    correctAnswer: 2,
    explanation: "Due to hoisting, the 'var x' declaration inside the function is hoisted to the top of the function scope. Since it's not initialized yet, it logs 'undefined'."
  },
  {
    id: 53,
    category: "JavaScript",
    difficulty: "challenging",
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
    id: 54,
    category: "JavaScript",
    difficulty: "challenging",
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
    id: 55,
    category: "JavaScript",
    difficulty: "challenging",
    question: "Which of the following is NOT a primitive data type in JavaScript?",
    code: null,
    options: ["string", "number", "boolean", "array"],
    correctAnswer: 3,
    explanation: "Arrays are objects in JavaScript. The primitive types are string, number, boolean, null, undefined, symbol, and bigint."
  },
  {
    id: 56,
    category: "JavaScript",
    difficulty: "challenging",
    question: "In JavaScript, which method is used to parse a JSON string into an object?",
    code: null,
    options: ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "JSON.decode()"],
    correctAnswer: 1,
    explanation: "JSON.parse() converts a JSON string into a JavaScript object. JSON.stringify() does the opposite."
  },

  // =========================================================================
  // WEB TECHNOLOGIES, SQL & APIS (57 - 60)
  // =========================================================================
  {
    id: 57,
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
    id: 58,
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
    id: 59,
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
  {
    id: 60,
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
  }
];

// Make the questions array available globally for other scripts
window.QUESTIONS = QUESTIONS;

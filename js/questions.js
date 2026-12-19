/**
 * PROJECT INDIRA - QUESTION BANK (60 Questions - HARD/ANTI-CHEAT)
 * Java Developer – Campus Placement Mock Assessment
 * - Long scenario-based questions
 * - Long descriptive options
 * - Multi-step reasoning required
 */

const QUESTIONS = [
  {
    id: 1,
    category: "Core Java",
    difficulty: "challenging",
    question: "Consider the following program carefully. The variable 'i' starts at 0 and is modified multiple times within a single expression using both post-increment and pre-increment operators. Trace the evaluation order strictly from left to right, remembering that post-increment returns the current value before incrementing while pre-increment increments first and then returns the new value. What will be the final printed output?",
    code: "public class Test {\n  public static void main(String[] args) {\n    int i = 0;\n    int j = i++ + ++i + i-- + --i;\n    System.out.println(i + \" \" + j);\n  }\n}",
    options: [
      "The program prints '0 4' because i++ returns 0 (i becomes 1), ++i makes i=2 and returns 2, i-- returns 2 (i becomes 1), and --i makes i=0 and returns 0, so j = 0+2+2+0 = 4 and final i = 0.",
      "The program prints '0 2' because the compiler evaluates all post-increments first and all pre-increments later, giving j = 0+0+1+1 = 2.",
      "The program prints '1 3' because the expression is evaluated right-to-left in Java, giving j = 3 and i = 1.",
      "The program fails to compile because multiple increment/decrement operators cannot appear in a single expression in Java."
    ],
    correctAnswer: 0,
    explanation: "Java evaluates strictly left-to-right. i++ returns 0 (i=1), ++i makes i=2 returns 2, i-- returns 2 (i=1), --i makes i=0 returns 0. j=0+2+2+0=4, i=0."
  },
  {
    id: 2,
    category: "Core Java",
    difficulty: "challenging",
    question: "A String variable is initially assigned a literal, then concatenated with another literal, and finally a substring operation is applied. Note that Strings in Java are immutable, so every operation returns a new String object. After all operations, the program concatenates the resulting string with its own length and prints it. What is the exact output?",
    code: "public class Test {\n  public static void main(String[] args) {\n    String s = \"Java\";\n    s = s + \"Script\";\n    s = s.substring(0, 4);\n    System.out.println(s + s.length());\n  }\n}",
    options: [
      "The output is 'Java4' because after concatenation s becomes 'JavaScript', substring(0,4) extracts 'Java', and its length is 4, so 'Java' + 4 = 'Java4'.",
      "The output is 'JavaScript10' because substring does not modify the string and the original 'JavaScript' with length 10 is printed.",
      "The output is 'Jav4' because substring(0,4) is exclusive of the end index and only 3 characters are taken.",
      "The output is 'Java4Java' because the original string is appended after the length."
    ],
    correctAnswer: 0,
    explanation: "s='JavaScript', substring(0,4)='Java', length=4, concatenation gives 'Java4'."
  },
  {
    id: 3,
    category: "Core Java",
    difficulty: "challenging",
    question: "An integer array is cloned using the clone() method, and then one element of the cloned array is modified. The program then compares the original array and the cloned array using the == operator and also prints the modified element from both arrays. Considering that clone() creates a shallow copy (a new array object with copied elements), what will be the exact output?",
    code: "public class Test {\n  public static void main(String[] args) {\n    int[] a = {1,2,3};\n    int[] b = a.clone();\n    b[0] = 9;\n    System.out.println(a[0] + \" \" + b[0] + \" \" + (a == b));\n  }\n}",
    options: [
      "The output is '1 9 false' because clone() creates a new array object, so modifying b[0] does not affect a[0], and a == b compares references which are different.",
      "The output is '9 9 true' because clone() returns the same reference, so both arrays point to the same memory.",
      "The output is '1 1 false' because clone() copies the array but the modification to b[0] is ignored.",
      "The output is '9 9 false' because clone() creates a new array but the modification propagates to the original."
    ],
    correctAnswer: 0,
    explanation: "clone() creates a shallow copy with a new reference. b[0]=9 only changes b. a[0]=1. a==b is false."
  },
  {
    id: 4,
    category: "Core Java",
    difficulty: "challenging",
    question: "Two Integer objects are created using autoboxing with the value 1000. The program compares them using the == operator and also using the equals() method. Remember that Java caches Integer objects only for values between -128 and 127. What will be the exact output of the two comparison statements?",
    code: "public class Test {\n  public static void main(String[] args) {\n    Integer a = 1000;\n    Integer b = 1000;\n    System.out.println(a == b);\n    System.out.println(a.equals(b));\n  }\n}",
    options: [
      "The program prints 'false' followed by 'true' because 1000 is outside the Integer cache range (-128 to 127), so a and b are different objects (== false), but equals() compares the numeric value (true).",
      "The program prints 'true' followed by 'true' because autoboxing always returns cached objects for all values.",
      "The program prints 'false' followed by 'false' because both == and equals() compare references for Integer objects.",
      "The program prints 'true' followed by 'false' because == compares values for wrapper classes while equals() compares references."
    ],
    correctAnswer: 0,
    explanation: "1000 is outside cache → different objects → == false. equals() compares value → true."
  },
  {
    id: 5,
    category: "Core Java",
    difficulty: "challenging",
    question: "A class contains two static initialization blocks and a static variable. The static blocks modify the static variable in sequence. Since static blocks execute in the order they appear in the class, before the main method runs, trace the value of the static variable step by step. What will be the final printed value?",
    code: "public class Test {\n  static int x = 10;\n  static { x += 5; }\n  static { x *= 2; }\n  public static void main(String[] args) {\n    System.out.println(x);\n  }\n}",
    options: [
      "The program prints '30' because x starts at 10, the first static block adds 5 (x=15), and the second static block multiplies by 2 (x=30) before main executes.",
      "The program prints '10' because static blocks do not execute unless explicitly called.",
      "The program prints '15' because only the first static block executes before main.",
      "The program prints '20' because static blocks are executed in reverse order."
    ],
    correctAnswer: 0,
    explanation: "Static blocks run in order: x=10→15→30."
  },
  {
    id: 6,
    category: "Core Java",
    difficulty: "challenging",
    question: "A String is created as a literal, another String is created using the new keyword with the same content, and then the intern() method is called on the second String. The program compares the first String with the second using ==, and also compares the first String with the interned String using ==. Considering how the String Pool and intern() work, what will be the two boolean outputs?",
    code: "public class Test {\n  public static void main(String[] args) {\n    String s1 = \"A\";\n    String s2 = new String(\"A\");\n    String s3 = s2.intern();\n    System.out.println(s1 == s2);\n    System.out.println(s1 == s3);\n  }\n}",
    options: [
      "The program prints 'false' then 'true' because s1 is in the String Pool, s2 is a new heap object (so s1 == s2 is false), and s2.intern() returns the pool reference which is the same as s1 (so s1 == s3 is true).",
      "The program prints 'true' then 'true' because both s2 and s3 are automatically placed in the String Pool.",
      "The program prints 'false' then 'false' because intern() always creates a new String object.",
      "The program prints 'true' then 'false' because s1 and s2 have the same content so == returns true, but intern() returns a different object."
    ],
    correctAnswer: 0,
    explanation: "s1 pool, s2 heap → false. intern() returns pool ref → s1==s3 true."
  },
  {
    id: 7,
    category: "Core Java",
    difficulty: "challenging",
    question: "A local variable is declared as final but is not initialized at the point of declaration. Later in the same method, it is assigned a value exactly once before being printed. The question is whether Java allows this pattern for final local variables. What will happen when this program is compiled and run?",
    code: "public class Test {\n  public static void main(String[] args) {\n    final int x;\n    x = 10;\n    System.out.println(x);\n  }\n}",
    options: [
      "The program compiles and prints '10' because a final local variable can be declared without initialization and assigned exactly once later before use.",
      "The program fails to compile because final variables must be initialized at the point of declaration.",
      "The program compiles and prints '0' because final variables default to zero.",
      "The program compiles but throws a runtime exception when printing x."
    ],
    correctAnswer: 0,
    explanation: "Final local variable can be assigned once after declaration, as long as it's before use."
  },
  {
    id: 8,
    category: "Core Java",
    difficulty: "challenging",
    question: "A byte variable is assigned a value and then an attempt is made to add an integer literal to it using the += operator versus the + operator. Consider Java's type promotion rules: byte + int promotes to int, and assignment back to byte requires an explicit cast unless a compound assignment operator is used. Which statement correctly describes what happens?",
    code: "public class Test {\n  public static void main(String[] args) {\n    byte b = 10;\n    b = b + 5;\n    System.out.println(b);\n  }\n}",
    options: [
      "The program fails to compile because b + 5 promotes byte to int, and assigning an int back to a byte variable requires an explicit cast, which is missing here.",
      "The program compiles and prints '15' because the compiler automatically narrows the int result back to byte.",
      "The program compiles and prints '10' because the addition is ignored for byte types.",
      "The program compiles but throws an ArithmeticException at runtime."
    ],
    correctAnswer: 0,
    explanation: "b+5 is int. Assigning int to byte without cast → compile error."
  },
  {
    id: 9,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "A for-loop is written with an empty initialization section, and the loop variable is declared and initialized before the loop. Inside the loop, a break statement is executed when the loop variable reaches a certain value. Trace the loop carefully and determine the final value of the loop variable that gets printed after the loop exits.",
    code: "public class Test {\n  public static void main(String[] args) {\n    int i = 0;\n    for (; i < 5; i++) {\n      if (i == 3) break;\n    }\n    System.out.println(i);\n  }\n}",
    options: [
      "The program prints '3' because the loop breaks when i equals 3, and the break statement exits the loop before the increment i++ is executed for that iteration.",
      "The program prints '2' because the loop breaks before i is incremented to 3.",
      "The program prints '4' because the break happens after the increment.",
      "The program prints '5' because the loop runs to completion."
    ],
    correctAnswer: 0,
    explanation: "Break at i==3 exits immediately; i=3 is printed."
  },
  {
    id: 10,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "A while-loop increments a counter and uses both continue and break statements at different counter values. The continue skips printing for one value, and the break stops the loop at another value. Trace the loop carefully and determine exactly which numbers are printed, in order, separated by spaces.",
    code: "public class Test {\n  public static void main(String[] args) {\n    int x = 0;\n    while (x < 5) {\n      x++;\n      if (x == 2) continue;\n      if (x == 4) break;\n      System.out.print(x + \" \");\n    }\n  }\n}",
    options: [
      "The program prints '1 3' because x=1 is printed, x=2 hits continue (skipped), x=3 is printed, and x=4 hits break (loop ends before printing).",
      "The program prints '1 2 3' because continue only skips the increment, not the print.",
      "The program prints '1 2 3 4' because break only exits the current iteration.",
      "The program prints '1 3 5' because the loop continues past 4."
    ],
    correctAnswer: 0,
    explanation: "x=1 print, x=2 continue, x=3 print, x=4 break → '1 3'."
  },
  {
    id: 11,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "An integer array of five elements is iterated using a for-loop that increments the index by 2 each time instead of 1. The values at those indices are summed into an accumulator. Trace which indices are visited and what values they hold, then determine the final sum that gets printed.",
    code: "public class Test {\n  public static void main(String[] args) {\n    int[] a = {1,2,3,4,5};\n    int sum = 0;\n    for (int i = 0; i < a.length; i += 2) {\n      sum += a[i];\n    }\n    System.out.println(sum);\n  }\n}",
    options: [
      "The program prints '9' because the loop visits indices 0, 2, and 4, adding values 1 + 3 + 5 = 9.",
      "The program prints '6' because the loop visits indices 1 and 3, adding 2 + 4 = 6.",
      "The program prints '15' because all elements are summed.",
      "The program prints '10' because the loop visits indices 0, 2, and 4 but adds 1 + 3 + 5 + 1 = 10."
    ],
    correctAnswer: 0,
    explanation: "Indices 0,2,4 → 1+3+5=9."
  },
  {
    id: 12,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "Two integer variables are swapped without using a temporary variable, using the XOR bitwise operator in three consecutive statements. Trace the XOR operations step by step, considering that XOR is its own inverse (a ^ a = 0 and a ^ 0 = a). What will be the final values of a and b after the swap?",
    code: "public class Test {\n  public static void main(String[] args) {\n    int a = 5, b = 10;\n    a = a ^ b;\n    b = a ^ b;\n    a = a ^ b;\n    System.out.println(a + \" \" + b);\n  }\n}",
    options: [
      "The program prints '10 5' because the XOR swap algorithm successfully swaps the values without a temporary variable.",
      "The program prints '5 10' because XOR operations cancel out and leave the values unchanged.",
      "The program prints '15 5' because the first XOR computes 15 and the rest propagate it.",
      "The program prints '5 15' because only b is modified by the XOR operations."
    ],
    correctAnswer: 0,
    explanation: "XOR swap: a=5^10=15, b=15^10=5, a=15^5=10 → '10 5'."
  },
  {
    id: 13,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "A StringBuilder is initialized with a string, then reversed in place, and then the StringBuilder is appended to itself. Since StringBuilder is mutable, both operations modify the same object. Trace the content step by step and determine the final printed string.",
    code: "public class Test {\n  public static void main(String[] args) {\n    StringBuilder sb = new StringBuilder(\"abc\");\n    sb.reverse();\n    sb.append(sb);\n    System.out.println(sb);\n  }\n}",
    options: [
      "The program prints 'cbacba' because reverse() changes 'abc' to 'cba', and then append(sb) appends the current content 'cba' to itself, giving 'cbacba'.",
      "The program prints 'cbaabc' because append(sb) appends the original 'abc' before reversing.",
      "The program prints 'abccba' because reverse() is applied after append.",
      "The program prints 'abcabc' because both operations are no-ops on StringBuilder."
    ],
    correctAnswer: 0,
    explanation: "reverse → 'cba', append(sb) → 'cbacba'."
  },
  {
    id: 14,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "Two separate integer arrays are created with identical contents, and the program compares them first using the == operator and then using Arrays.equals(). Remember that == compares object references while Arrays.equals() compares element-by-element contents. What will be the two boolean outputs?",
    code: "public class Test {\n  public static void main(String[] args) {\n    int[] a = {1,2,3};\n    int[] b = {1,2,3};\n    System.out.println(a == b);\n    System.out.println(java.util.Arrays.equals(a, b));\n  }\n}",
    options: [
      "The program prints 'false' then 'true' because a and b are different array objects (so == is false), but Arrays.equals() compares the contents element-by-element (so it returns true).",
      "The program prints 'true' then 'true' because both arrays have the same contents.",
      "The program prints 'false' then 'false' because both operators compare references.",
      "The program prints 'true' then 'false' because == compares contents and Arrays.equals() compares references."
    ],
    correctAnswer: 0,
    explanation: "Different refs → == false. Arrays.equals compares content → true."
  },
  {
    id: 15,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "A switch statement is written with multiple cases and a default case, but no break statements are included. The switch variable matches one of the middle cases. Due to fall-through behavior in Java switch statements, execution continues into subsequent cases until a break or the end of the switch is reached. What will be printed?",
    code: "public class Test {\n  public static void main(String[] args) {\n    int x = 3;\n    switch (x) {\n      case 1: System.out.print(\"A\");\n      case 3: System.out.print(\"B\");\n      case 4: System.out.print(\"C\");\n      default: System.out.print(\"D\");\n    }\n  }\n}",
    options: [
      "The program prints 'BCD' because execution starts at case 3 (printing B), and with no break statements, it falls through to case 4 (printing C) and then default (printing D).",
      "The program prints 'B' because only the matching case executes.",
      "The program prints 'BC' because fall-through stops before the default case.",
      "The program prints 'ABCD' because all cases execute from the top."
    ],
    correctAnswer: 0,
    explanation: "Fall-through from case 3 → B, C, D."
  },
  {
    id: 16,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "A String variable is explicitly set to null, and then it is concatenated with a string literal using the + operator. Consider how Java handles null in string concatenation: it converts null to the string 'null'. What will be printed?",
    code: "public class Test {\n  public static void main(String[] args) {\n    String s = null;\n    System.out.println(s + \"test\");\n  }\n}",
    options: [
      "The program prints 'nulltest' because Java converts the null reference to the string 'null' during string concatenation.",
      "The program prints 'test' because null is treated as an empty string.",
      "The program throws a NullPointerException at runtime.",
      "The program fails to compile because null cannot be concatenated."
    ],
    correctAnswer: 0,
    explanation: "null + \"test\" → \"nulltest\"."
  },
  {
    id: 17,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "A do-while loop starts with an integer value and subtracts 3 in each iteration, printing the value before decrementing. The loop condition checks if the value is greater than 0. Trace the values printed in each iteration, including the final value that causes the loop to terminate, and determine the exact sequence printed.",
    code: "public class Test {\n  public static void main(String[] args) {\n    int i = 10;\n    do {\n      System.out.print(i + \" \");\n      i -= 3;\n    } while (i > 0);\n  }\n}",
    options: [
      "The program prints '10 7 4 1' because the loop prints 10, 7, 4, and 1, and then i becomes -2 which fails the condition i > 0 and the loop exits.",
      "The program prints '10 7 4' because the loop stops when i becomes 1.",
      "The program prints '10 7' because the loop exits when i becomes 4.",
      "The program prints '10' because the do-while condition fails after the first iteration."
    ],
    correctAnswer: 0,
    explanation: "10,7,4,1 printed; i=-2 stops."
  },
  {
    id: 18,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "Three post-increment operations are chained together in a single addition expression. Each post-increment returns the current value and then increments the variable. Trace the value returned by each post-increment from left to right, sum them, and determine the final printed result.",
    code: "public class Test {\n  public static void main(String[] args) {\n    int a = 10;\n    System.out.println(a++ + a++ + a++);\n  }\n}",
    options: [
      "The program prints '33' because a++ returns 10 (a=11), then 11 (a=12), then 12 (a=13), and the sum is 10+11+12=33.",
      "The program prints '30' because each a++ returns the original value 10.",
      "The program prints '36' because the compiler evaluates all increments before the addition.",
      "The program prints '27' because the expression is evaluated right-to-left."
    ],
    correctAnswer: 0,
    explanation: "10+11+12=33."
  },
  {
    id: 19,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "Two strings are compared using the compareTo() method. The method returns the difference between the ASCII values of the first differing characters. Consider the strings 'abc' and 'abd': the first two characters match, and the third characters are 'c' and 'd'. What integer value will be printed?",
    code: "public class Test {\n  public static void main(String[] args) {\n    String s1 = \"abc\";\n    String s2 = \"abd\";\n    System.out.println(s1.compareTo(s2));\n  }\n}",
    options: [
      "The program prints '-1' because 'c' has ASCII value 99 and 'd' has ASCII value 100, and compareTo() returns 99 - 100 = -1.",
      "The program prints '0' because the strings have the same length.",
      "The program prints '1' because 'abc' comes before 'abd' alphabetically.",
      "The program prints '-3' because the difference is calculated over the entire string."
    ],
    correctAnswer: 0,
    explanation: "'c'(99) - 'd'(100) = -1."
  },
  {
    id: 20,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "An integer array of size 3 is created using the new keyword, so all elements are initialized to their default value. Two elements are then explicitly assigned values, and the program prints the sum of all three elements. Consider that the unassigned element retains its default value of 0. What will be printed?",
    code: "public class Test {\n  public static void main(String[] args) {\n    int[] a = new int[3];\n    a[0] = 1;\n    a[1] = 2;\n    System.out.println(a[0] + a[1] + a[2]);\n  }\n}",
    options: [
      "The program prints '3' because a[2] retains its default value of 0, so the sum is 1 + 2 + 0 = 3.",
      "The program prints '6' because all elements are initialized to 2.",
      "The program prints '0' because unassigned elements cause the entire array to be zeroed.",
      "The program throws an ArrayIndexOutOfBoundsException when accessing a[2]."
    ],
    correctAnswer: 0,
    explanation: "a[2]=0 default → 1+2+0=3."
  },
  {
    id: 21,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "A substring operation is called on a non-empty string with both the start and end indices set to 0. In Java, substring(beginIndex, endIndex) returns the characters from beginIndex to endIndex-1. When beginIndex equals endIndex, the result is an empty string. What will be the length of the resulting string?",
    code: "public class Test {\n  public static void main(String[] args) {\n    System.out.println(\"Hello\".substring(0, 0).length());\n  }\n}",
    options: [
      "The program prints '0' because substring(0, 0) returns an empty string, and the length of an empty string is 0.",
      "The program prints '1' because substring(0, 0) returns the first character.",
      "The program prints '5' because substring does not modify the string when indices are equal.",
      "The program fails to compile because beginIndex must be less than endIndex."
    ],
    correctAnswer: 0,
    explanation: "substring(0,0) = \"\" → length 0."
  },
  {
    id: 22,
    category: "Output Prediction",
    difficulty: "challenging",
    question: "Two post-increment operations are chained in a single addition expression. The first post-increment returns the current value and increments the variable, and the second post-increment returns the new value and increments again. Trace the values carefully and determine both the final value of x and the value of y.",
    code: "public class Test {\n  public static void main(String[] args) {\n    int x = 5;\n    int y = x++ + x++;\n    System.out.println(x + \" \" + y);\n  }\n}",
    options: [
      "The program prints '7 11' because x++ returns 5 (x=6), then x++ returns 6 (x=7), so y = 5+6 = 11 and final x = 7.",
      "The program prints '6 10' because both x++ return 5.",
      "The program prints '7 10' because the second x++ returns 5.",
      "The program prints '6 11' because the final increment is skipped."
    ],
    correctAnswer: 0,
    explanation: "5+6=11, x=7 → '7 11'."
  },
  {
    id: 23,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "A superclass defines a static method, and a subclass defines a static method with the same signature. In the main method, a superclass reference is assigned a subclass object, and the static method is called through the reference. Since static methods are resolved at compile time based on the reference type (not runtime object), which method is invoked?",
    code: "class A {\n  static void show() { System.out.println(\"A\"); }\n}\nclass B extends A {\n  static void show() { System.out.println(\"B\"); }\n}\npublic class Test {\n  public static void main(String[] args) {\n    A a = new B();\n    a.show();\n  }\n}",
    options: [
      "The program prints 'A' because static methods are resolved at compile time based on the reference type (A), not the runtime object type (B). Static methods do not participate in polymorphism.",
      "The program prints 'B' because runtime polymorphism applies to all methods including static ones.",
      "The program fails to compile because static methods cannot be called through object references.",
      "The program throws a runtime exception because the reference type and object type differ."
    ],
    correctAnswer: 0,
    explanation: "Static methods resolved by reference type → A."
  },
  {
    id: 24,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "A three-level inheritance hierarchy is defined with constructors in each class. When an object of the most derived class is created, the constructors execute in a specific order. Consider that each constructor implicitly calls super() first (unless explicitly specified otherwise). Trace the constructor execution order and determine the printed output.",
    code: "class A {\n  A() { System.out.print(\"A\"); }\n}\nclass B extends A {\n  B() { System.out.print(\"B\"); }\n}\nclass C extends B {\n  C() { System.out.print(\"C\"); }\n}\npublic class Test {\n  public static void main(String[] args) {\n    new C();\n  }\n}",
    options: [
      "The program prints 'ABC' because constructors execute from the top of the hierarchy down: A's constructor first, then B's, then C's.",
      "The program prints 'CBA' because constructors execute from the derived class up to the superclass.",
      "The program prints 'A' because only the superclass constructor is called.",
      "The program prints 'C' because only the most derived class constructor is called."
    ],
    correctAnswer: 0,
    explanation: "Constructors top-down: A→B→C."
  },
  {
    id: 25,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "An abstract class has an abstract method, and a concrete subclass implements that method. In the main method, an abstract class reference is assigned a concrete subclass object, and the method is called through the reference. Consider whether abstract class references can point to concrete subclass objects and whether polymorphism works in this case. What will be printed?",
    code: "abstract class A {\n  abstract void show();\n}\nclass B extends A {\n  void show() { System.out.println(\"B\"); }\n}\npublic class Test {\n  public static void main(String[] args) {\n    A a = new B();\n    a.show();\n  }\n}",
    options: [
      "The program prints 'B' because an abstract class reference can point to a concrete subclass object, and polymorphism dispatches the call to the subclass implementation.",
      "The program fails to compile because abstract classes cannot have references.",
      "The program throws a runtime exception because abstract classes cannot be instantiated.",
      "The program prints nothing because abstract methods have no implementation."
    ],
    correctAnswer: 0,
    explanation: "Abstract ref → concrete object, polymorphic call → B."
  },
  {
    id: 26,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "An interface defines a default method, and a class implements the interface and overrides the default method. In the main method, an interface reference is assigned an instance of the implementing class, and the method is called through the reference. Consider how default methods interact with overriding. What will be printed?",
    code: "interface I {\n  default void show() { System.out.println(\"I\"); }\n}\nclass A implements I {\n  public void show() { System.out.println(\"A\"); }\n}\npublic class Test {\n  public static void main(String[] args) {\n    I i = new A();\n    i.show();\n  }\n}",
    options: [
      "The program prints 'A' because class A overrides the default method from interface I, and polymorphism dispatches the call to A's implementation.",
      "The program prints 'I' because default methods always take precedence over class implementations.",
      "The program fails to compile because default methods cannot be overridden.",
      "The program throws a runtime exception because of ambiguity between I and A."
    ],
    correctAnswer: 0,
    explanation: "Class override wins → A."
  },
  {
    id: 27,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "A superclass has a member variable x, and a subclass also declares a member variable with the same name x. In the main method, a superclass reference is assigned a subclass object, and a method defined in the superclass is called that prints x. Consider that variables are not polymorphic—they are resolved by the reference type. What will be printed?",
    code: "class A {\n  int x = 10;\n  void show() { System.out.println(x); }\n}\nclass B extends A {\n  int x = 20;\n}\npublic class Test {\n  public static void main(String[] args) {\n    A a = new B();\n    a.show();\n  }\n}",
    options: [
      "The program prints '10' because variables are not polymorphic and show() is defined in A, so it accesses A's x (10) through the reference type A.",
      "The program prints '20' because the runtime object is B and B's x is accessed.",
      "The program prints '0' because x is not initialized.",
      "The program fails to compile because x is ambiguous."
    ],
    correctAnswer: 0,
    explanation: "Variables resolved by ref type → A's x=10."
  },
  {
    id: 28,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "A superclass defines a private method, and a subclass defines a method with the same signature but also private. In the main method, a superclass reference is assigned a subclass object, and the private method is called through the reference. Consider that private methods are not visible outside their class and are not overridden. What happens?",
    code: "class A {\n  private void show() { System.out.println(\"A\"); }\n}\nclass B extends A {\n  private void show() { System.out.println(\"B\"); }\n}\npublic class Test {\n  public static void main(String[] args) {\n    A a = new B();\n    a.show();\n  }\n}",
    options: [
      "The program fails to compile because the private method show() in class A is not accessible from the main method in Test class, even though it is called through a reference.",
      "The program prints 'A' because private methods are resolved by reference type.",
      "The program prints 'B' because private methods are overridden by the subclass.",
      "The program throws a runtime exception because private methods cannot be called through references."
    ],
    correctAnswer: 0,
    explanation: "Private method not visible outside A → compile error at a.show()."
  },
  {
    id: 29,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "A superclass defines a method and a subclass overrides it. The subclass also defines a display() method that calls super.show() to invoke the superclass version. In the main method, an instance of the subclass is created and display() is called. Trace which show() method is invoked and what gets printed.",
    code: "class A {\n  void show() { System.out.println(\"A\"); }\n}\nclass B extends A {\n  void show() { System.out.println(\"B\"); }\n  void display() { super.show(); }\n}\npublic class Test {\n  public static void main(String[] args) {\n    new B().display();\n  }\n}",
    options: [
      "The program prints 'A' because super.show() explicitly invokes the superclass version of show(), bypassing the subclass override.",
      "The program prints 'B' because display() is called on a B object and polymorphism applies.",
      "The program prints 'AB' because both methods are called.",
      "The program fails to compile because super cannot be used in a method."
    ],
    correctAnswer: 0,
    explanation: "super.show() → A's show() → 'A'."
  },
  {
    id: 30,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "A superclass has a parameterized constructor, and a subclass has a no-argument constructor that explicitly calls super(10). In the main method, an object of the subclass is created. Trace the constructor execution order and determine what gets printed first.",
    code: "class A {\n  A(int x) { System.out.println(\"A\" + x); }\n}\nclass B extends A {\n  B() { super(10); System.out.println(\"B\"); }\n}\npublic class Test {\n  public static void main(String[] args) {\n    new B();\n  }\n}",
    options: [
      "The program prints 'A10' followed by 'B' because super(10) invokes A's parameterized constructor first, and then B's constructor body executes.",
      "The program prints 'B' followed by 'A10' because the subclass constructor runs first.",
      "The program prints 'A10' only because B's constructor body is skipped after super().",
      "The program fails to compile because super(10) cannot be used in a no-arg constructor."
    ],
    correctAnswer: 0,
    explanation: "super(10) → A10, then B → 'A10 B'."
  },
  {
    id: 31,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "A superclass defines a final method, and a subclass attempts to override it with a method of the same signature. Consider that final methods cannot be overridden by subclasses in Java. What will happen when this code is compiled?",
    code: "class A {\n  final void show() { System.out.println(\"A\"); }\n}\nclass B extends A {\n  void show() { System.out.println(\"B\"); }\n}\npublic class Test {\n  public static void main(String[] args) {\n    new B().show();\n  }\n}",
    options: [
      "The program fails to compile because class B attempts to override a final method from class A, which is not allowed in Java.",
      "The program prints 'A' because the final method takes precedence.",
      "The program prints 'B' because the subclass method overrides the final method at runtime.",
      "The program throws a runtime exception when show() is called."
    ],
    correctAnswer: 0,
    explanation: "Final method cannot be overridden → compile error."
  },
  {
    id: 32,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "A superclass and a subclass both define static initialization blocks and constructors. When an object of the subclass is created, consider the order: static blocks of superclass, static blocks of subclass, then superclass constructor, then subclass constructor. Trace this order and determine the printed sequence.",
    code: "class A {\n  static { System.out.println(\"A-static\"); }\n  A() { System.out.println(\"A-ctor\"); }\n}\nclass B extends A {\n  static { System.out.println(\"B-static\"); }\n  B() { System.out.println(\"B-ctor\"); }\n}\npublic class Test {\n  public static void main(String[] args) {\n    new B();\n  }\n}",
    options: [
      "The program prints 'A-static', 'B-static', 'A-ctor', 'B-ctor' in that order because static blocks of the superclass and subclass execute first (superclass first), followed by constructors from superclass to subclass.",
      "The program prints 'A-static', 'A-ctor', 'B-static', 'B-ctor' because static blocks and constructors are interleaved per class.",
      "The program prints 'B-static', 'A-static', 'B-ctor', 'A-ctor' because the subclass is loaded first.",
      "The program prints 'A-ctor', 'B-ctor', 'A-static', 'B-static' because constructors run before static blocks."
    ],
    correctAnswer: 0,
    explanation: "Static blocks (A then B) → constructors (A then B)."
  },
  {
    id: 33,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "Two interfaces both declare a method with the same signature. A class implements both interfaces and provides a single implementation of the method. Consider whether this is allowed in Java and what happens when the method is called through an instance of the class.",
    code: "interface A { void show(); }\ninterface B { void show(); }\nclass C implements A, B {\n  public void show() { System.out.println(\"C\"); }\n}\npublic class Test {\n  public static void main(String[] args) {\n    new C().show();\n  }\n}",
    options: [
      "The program prints 'C' because a class can implement multiple interfaces, and a single method implementation satisfies both interface contracts.",
      "The program fails to compile because the class cannot implement two interfaces with the same method.",
      "The program throws a runtime exception because of ambiguity between A and B.",
      "The program prints nothing because the method is ambiguous."
    ],
    correctAnswer: 0,
    explanation: "Single impl satisfies both → prints C."
  },
  {
    id: 34,
    category: "OOPs Concepts",
    difficulty: "challenging",
    question: "A superclass constructor calls a method that is overridden in the subclass. The subclass also has an instance variable that is initialized after the superclass constructor runs. When an object of the subclass is created, trace the order of initialization and determine what value the overridden method sees for the subclass variable.",
    code: "class A {\n  A() { show(); }\n  void show() { System.out.println(\"A\"); }\n}\nclass B extends A {\n  int x = 10;\n  void show() { System.out.println(\"B \" + x); }\n}\npublic class Test {\n  public static void main(String[] args) {\n    new B();\n  }\n}",
    options: [
      "The program prints 'B 0' because A's constructor calls the overridden show() before B's instance variable x is initialized, so x still has its default value 0.",
      "The program prints 'B 10' because B's instance variable is initialized before A's constructor runs.",
      "The program prints 'A' because A's constructor calls A's show() method.",
      "The program fails to compile because show() is called before B is fully constructed."
    ],
    correctAnswer: 0,
    explanation: "A's ctor calls overridden show() before B's field init → x=0 → 'B 0'."
  },
  {
    id: 35,
    category: "Collections",
    difficulty: "challenging",
    question: "An ArrayList is populated with three elements including a duplicate. Then the remove(Object) method is called with one of the values. Consider that remove(Object) removes only the first occurrence of the specified element. Trace the list before and after removal and determine the final printed list.",
    code: "public class Test {\n  public static void main(String[] args) {\n    java.util.List<String> list = new java.util.ArrayList<>();\n    list.add(\"A\");\n    list.add(\"B\");\n    list.add(\"A\");\n    list.remove(\"A\");\n    System.out.println(list);\n  }\n}",
    options: [
      "The program prints '[B, A]' because remove(\"A\") removes only the first occurrence of \"A\", leaving the second \"A\" in the list.",
      "The program prints '[A, B]' because remove(\"A\") removes the last occurrence.",
      "The program prints '[B]' because all occurrences of \"A\" are removed.",
      "The program prints '[A]' because only the duplicate is removed."
    ],
    correctAnswer: 0,
    explanation: "remove(Object) removes first \"A\" → [B, A]."
  },
  {
    id: 36,
    category: "Collections",
    difficulty: "challenging",
    question: "A HashSet is populated with three elements, one of which is a duplicate. Consider that HashSet does not allow duplicate elements and silently ignores duplicates when added. What will be the size of the set after all three add() calls?",
    code: "public class Test {\n  public static void main(String[] args) {\n    java.util.Set<String> s = new java.util.HashSet<>();\n    s.add(\"A\");\n    s.add(\"B\");\n    s.add(\"A\");\n    System.out.println(s.size());\n  }\n}",
    options: [
      "The program prints '2' because HashSet ignores the duplicate \"A\" and stores only unique elements.",
      "The program prints '3' because HashSet allows duplicates like ArrayList.",
      "The program prints '1' because all elements are merged into one.",
      "The program prints '0' because HashSet starts empty and duplicates cause removal."
    ],
    correctAnswer: 0,
    explanation: "HashSet ignores duplicate → size 2."
  },
  {
    id: 37,
    category: "Collections",
    difficulty: "challenging",
    question: "A HashMap is populated with three key-value pairs, where the third put() uses the same key as the first. Consider that HashMap overwrites the value when the same key is inserted again. Trace the map's state and determine what get(\"A\") returns and what the size is.",
    code: "public class Test {\n  public static void main(String[] args) {\n    java.util.Map<String,Integer> m = new java.util.HashMap<>();\n    m.put(\"A\", 1);\n    m.put(\"B\", 2);\n    m.put(\"A\", 3);\n    System.out.println(m.get(\"A\") + \" \" + m.size());\n  }\n}",
    options: [
      "The program prints '3 2' because the second put(\"A\", 3) overwrites the previous value 1, and the map contains only two unique keys (A and B).",
      "The program prints '1 3' because the first value is retained and the duplicate key is stored separately.",
      "The program prints '3 3' because three entries are stored.",
      "The program prints '1 2' because the second put is ignored."
    ],
    correctAnswer: 0,
    explanation: "Overwrite A=3, size=2 → '3 2'."
  },
  {
    id: 38,
    category: "Strings",
    difficulty: "challenging",
    question: "A String is built incrementally using the += operator three times. Consider that each += creates a new String object (since String is immutable). Trace the final content of the variable and determine what gets printed.",
    code: "public class Test {\n  public static void main(String[] args) {\n    String s = \"a\";\n    s += \"b\";\n    s += \"c\";\n    System.out.println(s);\n  }\n}",
    options: [
      "The program prints 'abc' because each += operation creates a new String and reassigns s, resulting in the concatenation 'a' + 'b' + 'c' = 'abc'.",
      "The program prints 'a' because String is immutable and += has no effect.",
      "The program prints 'ab' because only the first += takes effect.",
      "The program fails to compile because += cannot be used with Strings."
    ],
    correctAnswer: 0,
    explanation: "s becomes 'abc'."
  },
  {
    id: 39,
    category: "Strings",
    difficulty: "challenging",
    question: "The indexOf() and lastIndexOf() methods are called on a String with a character that appears more than once. Consider that indexOf() returns the first occurrence and lastIndexOf() returns the last occurrence. Trace the string 'Hello' and determine the two indices printed.",
    code: "public class Test {\n  public static void main(String[] args) {\n    String s = \"Hello\";\n    System.out.println(s.indexOf('l') + \" \" + s.lastIndexOf('l'));\n  }\n}",
    options: [
      "The program prints '2 3' because 'l' appears at indices 2 and 3 in 'Hello' (0-indexed), so indexOf returns 2 and lastIndexOf returns 3.",
      "The program prints '3 3' because both methods return the last occurrence.",
      "The program prints '2 2' because both methods return the first occurrence.",
      "The program prints '3 2' because indexOf returns the last and lastIndexOf returns the first."
    ],
    correctAnswer: 0,
    explanation: "'Hello': l at 2 and 3."
  },
  {
    id: 40,
    category: "Exceptions",
    difficulty: "challenging",
    question: "A try-catch-finally block is written where the try block prints a character, then throws a RuntimeException. The catch block catches Exception and prints another character, and the finally block prints a third character. Consider that the finally block always executes regardless of exception handling. What is the exact printed sequence?",
    code: "public class Test {\n  public static void main(String[] args) {\n    try {\n      System.out.print(\"A\");\n      throw new RuntimeException();\n    } catch (Exception e) {\n      System.out.print(\"B\");\n    } finally {\n      System.out.print(\"C\");\n    }\n  }\n}",
    options: [
      "The program prints 'ABC' because 'A' is printed before the exception, 'B' is printed in the catch block, and 'C' is printed in the finally block which always executes.",
      "The program prints 'AC' because the catch block is skipped.",
      "The program prints 'AB' because the finally block is skipped after catch.",
      "The program prints 'BC' because 'A' is not printed before the exception."
    ],
    correctAnswer: 0,
    explanation: "A (try) → B (catch) → C (finally) = 'ABC'."
  },
  {
    id: 41,
    category: "Exceptions",
    difficulty: "challenging",
    question: "A method has a return statement inside a try block and also has a finally block. Consider that the finally block executes even when a return statement is encountered in the try block. What will be the order of execution and what gets printed?",
    code: "public class Test {\n  public static void main(String[] args) {\n    try {\n      return;\n    } finally {\n      System.out.println(\"Finally\");\n    }\n  }\n}",
    options: [
      "The program prints 'Finally' because the finally block executes before the method actually returns, even though there is a return statement in the try block.",
      "The program prints nothing because the return statement skips the finally block.",
      "The program fails to compile because return cannot be used in a try block with finally.",
      "The program throws a runtime exception."
    ],
    correctAnswer: 0,
    explanation: "Finally always executes → 'Finally'."
  },
  {
    id: 42,
    category: "Exceptions",
    difficulty: "challenging",
    question: "A try block throws a RuntimeException with a message, and the catch block catches Exception and prints the message using getMessage(). Consider that getMessage() returns only the detail message string, not the exception class name. What will be printed?",
    code: "public class Main {\n  public static void main(String[] args) {\n    try {\n      throw new RuntimeException(\"Error\");\n    } catch (Exception e) {\n      System.out.println(e.getMessage());\n    }\n  }\n}",
    options: [
      "The program prints 'Error' because getMessage() returns only the detail message string passed to the RuntimeException constructor.",
      "The program prints 'RuntimeException: Error' because getMessage() includes the class name.",
      "The program prints nothing because getMessage() returns null.",
      "The program fails to compile because RuntimeException cannot be caught by Exception."
    ],
    correctAnswer: 0,
    explanation: "getMessage() → 'Error'."
  },
  {
    id: 43,
    category: "Exceptions",
    difficulty: "challenging",
    question: "An array of length 3 is accessed at index 3. Consider that Java arrays are 0-indexed, so valid indices are 0, 1, and 2. What happens when index 3 is accessed?",
    code: "public class Test {\n  public static void main(String[] args) {\n    int[] arr = {1, 2, 3};\n    System.out.println(arr[3]);\n  }\n}",
    options: [
      "The program throws ArrayIndexOutOfBoundsException at runtime because index 3 is out of bounds for an array of length 3 (valid indices 0-2).",
      "The program prints '0' because out-of-bounds access returns default value.",
      "The program prints 'null' because arrays return null for invalid indices.",
      "The program fails to compile because index 3 is not a valid constant."
    ],
    correctAnswer: 0,
    explanation: "Index 3 invalid → ArrayIndexOutOfBoundsException."
  },
  {
    id: 44,
    category: "Exceptions",
    difficulty: "challenging",
    question: "A method declares that it throws a checked exception, but the calling method does not catch it or declare it. Consider that checked exceptions must be either caught or declared in the method signature. What will happen?",
    code: "public class Test {\n  void show() throws java.io.IOException {\n    throw new java.io.IOException();\n  }\n  public static void main(String[] args) {\n    new Test().show();\n  }\n}",
    options: [
      "The program fails to compile because main() calls show() which throws a checked IOException, but main() neither catches it nor declares 'throws IOException'.",
      "The program compiles and runs fine because checked exceptions are automatically handled.",
      "The program compiles but throws IOException at runtime.",
      "The program fails to compile because IOException is not a valid exception."
    ],
    correctAnswer: 0,
    explanation: "Checked exception unhandled in main → compile error."
  },
  {
    id: 45,
    category: "JavaScript",
    difficulty: "challenging",
    question: "In JavaScript, a variable is declared with var inside a function, and the same variable name is also used in the outer scope. Due to hoisting, the inner var declaration is moved to the top of the function scope but remains uninitialized. What will be logged when the function is called?",
    code: "var x = 10;\nfunction foo() {\n  console.log(x);\n  var x = 20;\n}\nfoo();",
    options: [
      "The program logs 'undefined' because the inner 'var x' declaration is hoisted to the top of foo() but its assignment (x=20) happens after the console.log, so x is undefined at that point.",
      "The program logs '10' because the outer x is accessed before the inner declaration.",
      "The program logs '20' because hoisting moves both declaration and assignment to the top.",
      "The program throws a ReferenceError because x is not defined."
    ],
    correctAnswer: 0,
    explanation: "Hoisting: inner var x hoisted uninitialized → undefined."
  },
  {
    id: 46,
    category: "JavaScript",
    difficulty: "challenging",
    question: "In JavaScript, the typeof operator is applied to NaN. Consider that NaN stands for 'Not a Number' but is actually a special numeric value. What will typeof NaN return?",
    code: "console.log(typeof NaN);",
    options: [
      "The program logs 'number' because NaN is a special numeric value in JavaScript, and typeof returns 'number' for it despite its name meaning 'Not a Number'.",
      "The program logs 'NaN' because typeof returns the value itself for special values.",
      "The program logs 'undefined' because NaN is not defined.",
      "The program logs 'object' because NaN is treated as an object."
    ],
    correctAnswer: 0,
    explanation: "typeof NaN → 'number'."
  },
  {
    id: 47,
    category: "JavaScript",
    difficulty: "challenging",
    question: "In JavaScript, the expression 0.1 + 0.2 is compared to 0.3 using strict equality (===). Consider that JavaScript uses IEEE 754 floating-point representation, which can cause precision issues. What will be logged?",
    code: "console.log(0.1 + 0.2 === 0.3);",
    options: [
      "The program logs 'false' because due to IEEE 754 floating-point precision, 0.1 + 0.2 evaluates to 0.30000000000000004, which is not strictly equal to 0.3.",
      "The program logs 'true' because JavaScript rounds floating-point results automatically.",
      "The program logs 'NaN' because the comparison is invalid.",
      "The program throws a syntax error."
    ],
    correctAnswer: 0,
    explanation: "0.1+0.2 = 0.30000000000000004 ≠ 0.3 → false."
  },
  {
    id: 48,
    category: "JavaScript",
    difficulty: "challenging",
    question: "In JavaScript, an array is iterated using forEach, and the callback reassigns its parameter to a new value. Consider that the parameter is a local copy of the element, not a reference to the array slot. What will be logged when the original array is printed after forEach?",
    code: "const arr = [1, 2, 3];\narr.forEach((val) => {\n  val = val * 2;\n});\nconsole.log(arr);",
    options: [
      "The program logs '[1, 2, 3]' because forEach passes each element by value to the callback, and reassigning 'val' does not modify the original array.",
      "The program logs '[2, 4, 6]' because forEach modifies the array in place.",
      "The program logs 'undefined' because forEach returns undefined.",
      "The program throws a TypeError because const arrays cannot be modified."
    ],
    correctAnswer: 0,
    explanation: "forEach callback param is a copy → array unchanged."
  },
  {
    id: 49,
    category: "JavaScript",
    difficulty: "challenging",
    question: "In JavaScript, a function is defined inside another function and references a variable from the outer function. Even after the outer function has returned, the inner function still has access to that variable. What is this concept called and what does it demonstrate?",
    code: "function outer() {\n  let count = 0;\n  return function inner() {\n    count++;\n    return count;\n  };\n}\nconst fn = outer();\nconsole.log(fn());\nconsole.log(fn());",
    options: [
      "This demonstrates a closure. The inner function retains access to 'count' even after outer() has returned, so the two calls log '1' and '2' respectively because the same 'count' variable persists across calls.",
      "This demonstrates hoisting. The variable 'count' is hoisted to the global scope, so both calls log '1'.",
      "This demonstrates polymorphism. The inner function behaves differently on each call.",
      "This demonstrates recursion. The inner function calls itself."
    ],
    correctAnswer: 0,
    explanation: "Closure: count persists → logs 1, then 2."
  },
  {
    id: 50,
    category: "JavaScript",
    difficulty: "challenging",
    question: "In JavaScript, the == operator performs type coercion while === performs strict comparison. Consider the expression '5' == 5 and '5' === 5. What will be the two boolean results?",
    code: "console.log('5' == 5);\nconsole.log('5' === 5);",
    options: [
      "The program logs 'true' then 'false' because == coerces the string '5' to number 5 (so true), while === requires same type and value (string vs number → false).",
      "The program logs 'true' then 'true' because both operators compare values only.",
      "The program logs 'false' then 'false' because string and number are never equal.",
      "The program logs 'false' then 'true' because == compares types and === compares values."
    ],
    correctAnswer: 0,
    explanation: "== coerces → true; === strict → false."
  },
  {
    id: 51,
    category: "Web Technologies",
    difficulty: "challenging",
    question: "A CSS selector uses the child combinator (>) between a div and a p element. Consider that the child combinator selects only direct children, not deeper descendants. Which elements does the selector 'div > p' target?",
    code: "div > p { color: red; }",
    options: [
      "The selector targets only <p> elements that are direct children of a <div>, not <p> elements nested deeper inside other elements within the div.",
      "The selector targets all <p> elements inside a <div> at any nesting level.",
      "The selector targets all <div> elements that are direct children of a <p>.",
      "The selector targets only the first <p> element inside a <div>."
    ],
    correctAnswer: 0,
    explanation: "'>' selects direct children only."
  },
  {
    id: 52,
    category: "Web Technologies",
    difficulty: "challenging",
    question: "An HTTP request is sent to a server, and the server responds with status code 404. Consider what each status code range means: 2xx success, 3xx redirect, 4xx client error, 5xx server error. What does 404 specifically indicate?",
    code: null,
    options: [
      "404 indicates 'Not Found' — the server could not find the requested resource, which is a client-side error (4xx range).",
      "404 indicates 'Internal Server Error' — the server crashed while processing the request.",
      "404 indicates 'Unauthorized' — the client is not authenticated.",
      "404 indicates 'OK' — the request was successful."
    ],
    correctAnswer: 0,
    explanation: "404 = Not Found (client error)."
  },
  {
    id: 53,
    category: "SQL",
    difficulty: "challenging",
    question: "A SQL query uses INNER JOIN between two tables. Consider that INNER JOIN returns only rows where the join condition matches in both tables. If table A has 5 rows and table B has 3 rows, and only 2 rows match the join condition, how many rows will the result contain?",
    code: null,
    options: [
      "The result contains 2 rows because INNER JOIN returns only the rows that have matching values in both tables, and only 2 rows satisfy the join condition.",
      "The result contains 5 rows because all rows from table A are returned.",
      "The result contains 3 rows because all rows from table B are returned.",
      "The result contains 8 rows because INNER JOIN combines all rows from both tables."
    ],
    correctAnswer: 0,
    explanation: "INNER JOIN → only matching rows → 2."
  },
  {
    id: 54,
    category: "SQL",
    difficulty: "challenging",
    question: "A SQL query uses the HAVING clause after a GROUP BY. Consider that WHERE filters rows before grouping, while HAVING filters groups after aggregation. If you want to filter groups based on an aggregate function like COUNT(), which clause must you use?",
    code: null,
    options: [
      "You must use HAVING because it is applied after GROUP BY and can reference aggregate functions like COUNT(), whereas WHERE cannot be used with aggregate functions.",
      "You must use WHERE because it filters rows before grouping.",
      "You can use either WHERE or HAVING interchangeably.",
      "You must use ORDER BY because it sorts groups."
    ],
    correctAnswer: 0,
    explanation: "HAVING filters groups after aggregation."
  },
  {
    id: 55,
    category: "SQL",
    difficulty: "challenging",
    question: "A table has a foreign key that references the primary key of another table. Consider what happens if you try to insert a row into the child table with a foreign key value that does not exist in the parent table. What will the database do?",
    code: null,
    options: [
      "The database will reject the insert with a foreign key constraint violation because the foreign key value must reference an existing primary key value in the parent table.",
      "The database will insert the row and automatically create the missing parent row.",
      "The database will insert the row with a null foreign key.",
      "The database will ignore the foreign key and insert the row normally."
    ],
    correctAnswer: 0,
    explanation: "FK constraint: referenced value must exist in parent → violation rejected."
  },
  {
    id: 56,
    category: "SQL",
    difficulty: "challenging",
    question: "A database is normalized to reduce redundancy. Consider that normalization involves dividing tables into smaller ones and linking them with foreign keys. What is the primary goal of normalization?",
    code: null,
    options: [
      "The primary goal is to organize data to minimize redundancy and improve data integrity by dividing tables and linking them through relationships.",
      "The primary goal is to encrypt the database for security.",
      "The primary goal is to add indexes for faster queries.",
      "The primary goal is to back up data regularly."
    ],
    correctAnswer: 0,
    explanation: "Normalization → minimize redundancy, improve integrity."
  },
  {
    id: 57,
    category: "HTTP & APIs",
    difficulty: "challenging",
    question: "A REST API uses the PATCH method on a resource. Consider the difference between PUT and PATCH: PUT replaces the entire resource, while PATCH applies partial modifications. If you only want to update one field of a user object, which method is appropriate and why?",
    code: null,
    options: [
      "PATCH is appropriate because it applies partial modifications to a resource, allowing you to send only the field you want to update without replacing the entire resource.",
      "PUT is appropriate because it replaces the entire resource, which is safer.",
      "GET is appropriate because it retrieves the resource before updating.",
      "DELETE is appropriate because it removes the old resource before creating a new one."
    ],
    correctAnswer: 0,
    explanation: "PATCH = partial update; PUT = full replace."
  },
  {
    id: 58,
    category: "HTTP & APIs",
    difficulty: "challenging",
    question: "A REST API returns status code 500 when an unexpected error occurs on the server. Consider the status code ranges: 2xx success, 4xx client error, 5xx server error. What does 500 specifically indicate and whose fault is it?",
    code: null,
    options: [
      "500 indicates 'Internal Server Error' — an unexpected condition on the server prevented it from fulfilling the request. It is a server-side fault (5xx range), not the client's fault.",
      "500 indicates 'Bad Request' — the client sent invalid data.",
      "500 indicates 'Not Found' — the requested resource does not exist.",
      "500 indicates 'OK' — the request was successful."
    ],
    correctAnswer: 0,
    explanation: "500 = Internal Server Error (server-side)."
  },
  {
    id: 59,
    category: "Programming Logic",
    difficulty: "challenging",
    question: "A while-loop starts with i=0 and j=10. In each iteration, i is incremented by 2 and j is decremented by 2. The loop continues while i < j. Trace the values of i and j in each iteration and determine the final printed values after the loop exits.",
    code: "int i = 0;\nint j = 10;\nwhile (i < j) {\n  i += 2;\n  j -= 2;\n}\nSystem.out.println(i + \" \" + j);",
    options: [
      "The program prints '6 4' because the iterations are: i=2,j=8; i=4,j=6; i=6,j=4. At i=6, j=4, the condition i < j (6 < 4) is false, so the loop exits and prints '6 4'.",
      "The program prints '4 6' because the loop exits when i=4,j=6.",
      "The program prints '5 5' because the loop stops when i and j are equal.",
      "The program prints '4 4' because both variables converge to 4."
    ],
    correctAnswer: 0,
    explanation: "Iterations: (2,8),(4,6),(6,4) → condition false → '6 4'."
  },
  {
    id: 60,
    category: "Programming Logic",
    difficulty: "challenging",
    question: "A for-loop generates Fibonacci numbers by maintaining two variables a and b, computing c = a + b, then shifting a = b and b = c. The loop runs 5 times starting from a=0, b=1. Trace each iteration carefully and determine the final value of a that gets printed after the loop.",
    code: "int a = 0;\nint b = 1;\nfor(int i = 0; i < 5; i++) {\n  int c = a + b;\n  a = b;\n  b = c;\n}\nSystem.out.println(a);",
    options: [
      "The program prints '5' because after 5 iterations: (a=1,b=1), (a=1,b=2), (a=2,b=3), (a=3,b=5), (a=5,b=8). The final value of a is 5.",
      "The program prints '3' because the loop only runs 4 times.",
      "The program prints '8' because the final value of b is printed instead of a.",
      "The program prints '13' because the loop runs 6 times."
    ],
    correctAnswer: 0,
    explanation: "After 5 iterations a=5, b=8 → prints 5."
  }
];

window.QUESTIONS = QUESTIONS;


/* =========================================
   COURSE DATA
   Python, Java and SQL
========================================= */

const courseData = {

    /* =====================================
       1. PYTHON PROGRAMMING
    ===================================== */

    
python: {

    id: "python",
    title: "Python Programming",
    description: "Learn Python through structured lessons, practical examples and assessments.",
    level: "Beginner",

    chapters: [

        {
            id: "python-chapter-1",
            title: "Introduction to Python",
            lessons: [

                {
                    id: "python-1-1",
                    title: "Introduction to Python",
                    duration: "11 min",

                    explanation: `
                        <h2>What is Python?</h2>
                        <p>Python is a high-level, interpreted programming language known for its simple syntax and readability.</p>
                        <h3>Why learn Python?</h3>
                        <ul>
                            <li>Easy to understand and learn.</li>
                            <li>Used in data science and automation.</li>
                            <li>Supports object-oriented programming.</li>
                            <li>Has a large collection of libraries.</li>
                        </ul>
                    `,

                    code: `print("Hello, World!")`,

                    notes: [
                        "Python is an interpreted language.",
                        "Python uses indentation to define code blocks.",
                        "Python supports multiple programming paradigms."
                    ],

                    resources: [
                        {
                            title: "Official Python Documentation",
                            url: "https://docs.python.org/3/"
                        }
                    ],

                     video: "https://www.youtube.com/watch?v=DInMru2Eq6E"
                },

                {
                    id: "python-1-2",
                    title: "Installing Python",
                    duration: "14 min",

                    explanation: `
                        <h2>Installing Python</h2>
                        <p>Python can be installed from its official website. After installation, you can write and execute Python programs using an editor or IDE.</p>
                        <h3>Basic setup steps</h3>
                        <ol>
                            <li>Download Python from the official website.</li>
                            <li>Install Python on your system.</li>
                            <li>Enable Python in the system PATH.</li>
                            <li>Verify the installation using the terminal.</li>
                        </ol>
                    `,

                    code: `python --version`,

                    notes: [
                        "Download Python from python.org.",
                        "Check the installed version through the terminal.",
                        "An IDE can be used to write and run programs."
                    ],

                    resources: [
                        {
                            title: "Python Downloads",
                            url: "https://www.python.org/downloads/"
                        }
                    ],

                    video: "https://www.youtube.com/watch?v=La1BdF_sunw&list=PLdo5W4Nhv31bZSiqiOL5ta39vSnBxpOPT&index=4&t=26s"
                },

                {
                    id: "python-1-3",
                    title: "First Python Program",
                    duration: "13 min",

                    explanation: `
                        <h2>Writing Your First Program</h2>
                        <p>The print() function displays output on the screen.</p>
                        <p>It is commonly used to display messages, values and calculation results.</p>
                    `,

                    code: `print("Welcome to Python")
print(10 + 20)`,

                    notes: [
                        "The print() function displays output.",
                        "Python statements generally do not require semicolons."
                    ],

                    resources: [
                        {
                            title: "Python Print Function",
                            url: "https://docs.python.org/3/library/functions.html#print"
                        }
                    ],

                    video: "https://www.youtube.com/watch?v=lygaoUnJKF4&list=PLdo5W4Nhv31bZSiqiOL5ta39vSnBxpOPT&index=5"
                }

            ]
        },

        {
            id: "python-chapter-2",
            title: "Variables and Data Types",
            lessons: [

                {
                    id: "python-2-1",
                    title: "Variables",
                    duration: "9 min",

                    explanation: `
                        <h2>Variables in Python</h2>
                        <p>A variable is a name used to store a value in a program.</p>
                        <p>Python automatically determines the type of a variable when a value is assigned.</p>
                    `,

                    code: `name = "Harshini"
age = 20
print(name)
print(age)`,

                    notes: [
                        "Variables store values.",
                        "Python does not require explicit variable type declarations.",
                        "Variable names are case-sensitive."
                    ],

                    resources: [
                        {
                            title: "Python Variables",
                            url: "https://docs.python.org/3/tutorial/introduction.html"
                        }
                    ],

                    video: "https://www.youtube.com/watch?v=Vn4RuZ4Y2M0&list=PLdo5W4Nhv31bZSiqiOL5ta39vSnBxpOPT&index=11"
                },

                {
                    id: "python-2-2",
                    title: "Data Types",
                    duration: "24 min",

                    explanation: `
                        <h2>Python Data Types</h2>
                        <p>Data types describe the kind of value stored in a variable.</p>
                        <ul>
                            <li>int – Integer values</li>
                            <li>float – Decimal values</li>
                            <li>str – Text values</li>
                            <li>bool – True or False values</li>
                            <li>list – Ordered collections</li>
                            <li>dict – Key-value collections</li>
                        </ul>
                    `,

                    code: `age = 20
price = 99.5
name = "Python"
is_active = True

print(type(age))
print(type(price))
print(type(name))`,

                    notes: [
                        "Use type() to identify a value's data type.",
                        "Python supports built-in collection types."
                    ],

                    resources: [
                        {
                            title: "Python Built-in Types",
                            url: "https://docs.python.org/3/library/stdtypes.html"
                        }
                    ],

                    video: "https://www.youtube.com/watch?v=TTepNRy0wj8&list=PLdo5W4Nhv31bZSiqiOL5ta39vSnBxpOPT&index=12"
                },

                {
                    id: "python-2-3",
                    title: "Type Conversion",
                    duration: "15 min",

                    explanation: `
                        <h2>Type Conversion</h2>
                        <p>Type conversion changes a value from one data type to another.</p>
                        <p>Common conversion functions include int(), float() and str().</p>
                    `,

                    code: `number = "25"
converted_number = int(number)

print(converted_number + 5)`,

                    notes: [
                        "int() converts compatible values to integers.",
                        "float() converts compatible values to decimal numbers.",
                        "str() converts values to strings."
                    ],

                    resources: [
                        {
                            title: "Python Type Conversion",
                            url: "https://docs.python.org/3/library/functions.html"
                        }
                    ],

                    video: "https://www.youtube.com/watch?v=_WY-p2ZKv9Q&list=PLdo5W4Nhv31bZSiqiOL5ta39vSnBxpOPT&index=13"
                }

            ]
        },

        {
            id: "python-chapter-3",
            title: "Operators and Control Statements",
            lessons: [

                {
                    id: "python-3-1",
                    title: "Python Operators",
                    duration: "17 min",

                    explanation: `
                        <h2>Operators</h2>
                        <p>Operators perform operations on variables and values.</p>
                        <ul>
                            <li>Arithmetic operators</li>
                            <li>Comparison operators</li>
                            <li>Logical operators</li>
                            <li>Assignment operators</li>
                        </ul>
                    `,

                    code: `a = 10
b = 5

print(a + b)
print(a - b)
print(a * b)
print(a / b)`,

                    notes: [
                        "Arithmetic operators perform mathematical calculations.",
                        "Comparison operators return Boolean values."
                    ],

                    resources: [
                        {
                            title: "Python Operators",
                            url: "https://docs.python.org/3/library/stdtypes.html"
                        }
                    ],

                    video: "https://www.youtube.com/watch?v=XbjQ-heGd58&list=PLdo5W4Nhv31bZSiqiOL5ta39vSnBxpOPT&index=18"
                },

                {
                    id: "python-3-2",
                    title: "Conditional Statements",
                    duration: "18 min",

                    explanation: `
                        <h2>Conditional Statements</h2>
                        <p>Conditional statements execute different blocks of code based on conditions.</p>
                        <p>Python provides if, elif and else statements.</p>
                    `,

                    code: `number = 10

if number > 0:
    print("Positive number")
else:
    print("Not positive")`,

                    notes: [
                        "if checks a condition.",
                        "elif checks additional conditions.",
                        "else executes when previous conditions are false."
                    ],

                    resources: [
                        {
                            title: "Python Control Flow",
                            url: "https://docs.python.org/3/tutorial/controlflow.html"
                        }
                    ],

                    video: "https://www.youtube.com/watch?v=MMzXz7EDTZM&list=PLdo5W4Nhv31bZSiqiOL5ta39vSnBxpOPT&index=25"
                },

                {
                    id: "python-3-3",
                    title: "Loops",
                    duration: "20 min",

                    explanation: `
                        <h2>Loops in Python</h2>
                        <p>Loops execute a block of code repeatedly.</p>
                        <ul>
                            <li>for loop</li>
                            <li>while loop</li>
                        </ul>
                    `,

                    code: `for number in range(1, 6):
    print(number)`,

                    notes: [
                        "for loops iterate over a sequence.",
                        "while loops execute while a condition is true.",
                        "break exits a loop."
                    ],

                    resources: [
                        {
                            title: "Python Loops",
                            url: "https://docs.python.org/3/tutorial/controlflow.html"
                        }
                    ],

                    video: "https://www.youtube.com/watch?v=k4R7FwL2XYA&list=PLdo5W4Nhv31bZSiqiOL5ta39vSnBxpOPT&index=46"
                }

            ]
        },

        {
            id: "python-chapter-4",
            title: "Functions and Data Structures",
            lessons: [

                {
                    id: "python-4-1",
                    title: "Functions",
                    duration: "24 min",

                    explanation: `
                        <h2>Functions</h2>
                        <p>A function is a reusable block of code that performs a particular task.</p>
                        <p>Python functions are defined using the def keyword.</p>
                    `,

                    code: `def greet(name):
    print("Hello", name)

greet("Python")`,

                    notes: [
                        "Functions reduce code repetition.",
                        "Functions can accept parameters.",
                        "return sends a result back to the caller."
                    ],

                    resources: [
                        {
                            title: "Python Functions",
                            url: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions"
                        }
                    ],

                    video: "https://www.youtube.com/watch?v=eezLhJ5oGYg&list=PLdo5W4Nhv31bZSiqiOL5ta39vSnBxpOPT&index=60"
                },

                {
                    id: "python-4-2",
                    title: "Lists and Tuples",
                    duration: "20 min",

                    explanation: `
                        <h2>Lists and Tuples</h2>
                        <p>Lists and tuples store multiple values.</p>
                        <ul>
                            <li>Lists are mutable.</li>
                            <li>Tuples are immutable.</li>
                        </ul>
                    `,

                    code: `numbers = [10, 20, 30]
coordinates = (5, 10)

print(numbers[0])
print(coordinates[1])`,

                    notes: [
                        "Lists use square brackets.",
                        "Tuples use parentheses.",
                        "Both support indexing."
                    ],

                    resources: [
                        {
                            title: "Python Data Structures",
                            url: "https://docs.python.org/3/tutorial/datastructures.html"
                        }
                    ],

                    video: "https://www.youtube.com/watch?v=zLFituJxj6c&list=PLdo5W4Nhv31bZSiqiOL5ta39vSnBxpOPT&index=41"
                },

                {
                    id: "python-4-3",
                    title: "Dictionaries and Sets",
                    duration: "16 min",

                    explanation: `
                        <h2>Dictionaries and Sets</h2>
                        <p>Dictionaries store key-value pairs, while sets store unique elements.</p>
                    `,

                    code: `student = {
    "name": "Harshini",
    "age": 20
}

numbers = {10, 20, 30}

print(student["name"])
print(numbers)`,

                    notes: [
                        "Dictionaries use key-value pairs.",
                        "Sets contain unique elements.",
                        "Dictionary keys must be hashable."
                    ],

                    resources: [
                        {
                            title: "Python Dictionaries and Sets",
                            url: "https://docs.python.org/3/tutorial/datastructures.html"
                        }
                    ],

                    video: "https://www.youtube.com/watch?v=CTg_To0PwI8&list=PLdo5W4Nhv31bZSiqiOL5ta39vSnBxpOPT&index=42"
                }

            ]
        },

        {
            id: "python-chapter-5",
            title: "Object-Oriented Programming",
            lessons: [

                {
                    id: "python-5-1",
                    title: "Classes and Objects",
                    duration: "21 min",

                    explanation: `
                        <h2>Classes and Objects</h2>
                        <p>A class is a blueprint used to create objects.</p>
                        <p>An object is an instance of a class.</p>
                    `,

                    code: `class Student:
    def display(self):
        print("Welcome")

student = Student()
student.display()`,

                    notes: [
                        "Classes define attributes and methods.",
                        "Objects are instances of classes.",
                        "self refers to the current instance."
                    ],

                    resources: [
                        {
                            title: "Python Classes",
                            url: "https://docs.python.org/3/tutorial/classes.html"
                        }
                    ],

                    video: "https://www.youtube.com/watch?v=Ic7ZBKqkS1E&list=PLdo5W4Nhv31bZSiqiOL5ta39vSnBxpOPT&index=88"
                },

                {
                    id: "python-5-2",
                    title: "Inheritance",
                    duration: "27 min",

                    explanation: `
                        <h2>Inheritance</h2>
                        <p>Inheritance allows one class to reuse and extend the functionality of another class.</p>
                    `,

                    code: `class Animal:
    def sound(self):
        print("Animal sound")

class Dog(Animal):
    pass

dog = Dog()
dog.sound()`,

                    notes: [
                        "The parent class provides inherited features.",
                        "The child class can extend or override methods."
                    ],

                    resources: [
                        {
                            title: "Python Inheritance",
                            url: "https://docs.python.org/3/tutorial/classes.html"
                        }
                    ],

                    video: "https://www.youtube.com/watch?v=4SO3sScshvA&list=PLdo5W4Nhv31bZSiqiOL5ta39vSnBxpOPT&index=93"
                },

                {
                    id: "python-5-3",
                    title: "Exception Handling",
                    duration: "21 min",

                    explanation: `
                        <h2>Exception Handling</h2>
                        <p>Exception handling manages runtime errors without abruptly stopping the program.</p>
                        <p>Python uses try, except, else and finally blocks.</p>
                    `,

                    code: `try:
    number = int(input("Enter a number: "))
    print(10 / number)

except ZeroDivisionError:
    print("Cannot divide by zero")

except ValueError:
    print("Enter a valid number")`,

                    notes: [
                        "try contains code that may raise an exception.",
                        "except handles specific exceptions.",
                        "finally can execute cleanup code."
                    ],

                    resources: [
                        {
                            title: "Python Errors and Exceptions",
                            url: "https://docs.python.org/3/tutorial/errors.html"
                        }
                    ],

                    video: "https://www.youtube.com/watch?v=NMTEjQ8-AJM"
                }

            ]
        }

    ]

}

    /* =====================================
       2. JAVA PROGRAMMING
    ===================================== */

};

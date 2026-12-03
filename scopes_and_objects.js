// TODO: Create a global variable called globalCount
let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function demonstrateLocalScope() {
    let localCount = 10; // This only exists inside this function
    console.log("Inside function - Local Count: " + localCount);
    console.log("Inside function - Global Count: " + globalCount);
    return localCount;
}

// TODO: Create a function that tries to modify both variables
function modifyVariables() {
    globalCount = globalCount + 5; // This works - global can be changed from inside
    console.log("Inside function - Modified Global Count: " + globalCount);

    let localCount = 100; // This is a new local variable, not the one from the other function
    console.log("Inside modifyVariables - local Count: " + localCount);
}

demonstrateLocalScope();
modifyVariables();
console.log("Outside - global count: " + globalCount);
// console.log(localCount); // This would error - localCount does not exist out here!

//TODO: Create  a student constructor function
function Student(name,age,course) {
    this.name = name;
    this.age = age;
    this.course = course;
    this.introduce = function() {
        return "Hi, my name is " + this.name + ", I am " + this.age + " and I am studying " + this.course;
    }

}

// TODO: Create several student instances
let student1 = new Student("Alice", 20, "Computer Science");
let student2 = new Student("Bob", 22, "Mathematics");
let student3 = new Student("Charlie", 19, "Physics");

console.log(student1.introduce());
console.log(student2.introduce());
console.log(student3.introduce());

// TODO: Create an object literal with nested properties
let teacher = {
    name: "Dr. Smith",
    subject: "Computer Science",
    greet: function() {
        return "Hello, I teach " + this.subject + " and my name is " + this.name;
    },
    }; 

    console.log(teacher.greet());
    console.log("Teacher's name: " + teacher.name);
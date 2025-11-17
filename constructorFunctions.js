/**
  Mini Project 1 – Constructor Functions Version
 
 This file re-implements plainObjects.js using
 constructor functions for Course and Assignment.
 The output is the same as in plainObjects.js.
 */

/**
 Constructor for Assignment objects.
 Each Assignment has a title and a due date.
 */
function Assignment(title, dueDate) {
    this.title = title;
    this.dueDate = dueDate;
}

/**
 Shared method for all Assignment objects.
 Prints the assignment information in the same format
 as in plainObjects.js.
 */
Assignment.prototype.printAssignment = function () {
    console.log('   Title: ' + this.title + ' | Due Date: ' + this.dueDate);
};

/**
 Constructor for Course objects.
 Each Course has a name, an instructor, credit hours,
 and an array of Assignment objects.
 */
function Course(courseName, instructor, creditHours, assignments) {
    this.courseName = courseName;
    this.instructor = instructor;
    this.creditHours = creditHours;
    // Expect an array of Assignment objects
    this.assignments = assignments || [];
}

/**
 * Shared method for all Course objects.
 * Prints course info and then prints all assignments
 * using each Assignment's printAssignment() method.
 */
Course.prototype.courseInfo = function () {
    console.log('Course: ' + this.courseName +
                ' | Instructor: ' + this.instructor +
                ' | Credit Hours: ' + this.creditHours);
    console.log('Assignments >>>');
    for (let a of this.assignments) {
        a.printAssignment();
    }
};

// ------------------------------------------------------
// Create Assignment objects using the Assignment constructor
// (same data as in plainObjects.js)
// ------------------------------------------------------

let a1 = new Assignment('Project Proposal', 'Jan 15');
let a2 = new Assignment('Midterm Report', 'Feb 20');
let a3 = new Assignment('Final Report', 'Mar 30');
let a4 = new Assignment('Presentation', 'Apr 10');

// ------------------------------------------------------
// Create Course objects using the Course constructor
// (same data as in plainObjects.js)
// ------------------------------------------------------

let c1 = new Course(
    'Software Engineering',
    'Dr. Pepper',
    3,
    [a1, a2]
);

let c2 = new Course(
    'Data Science',
    'Dr. Evil',
    6,
    [a3, a4]
);

// ------------------------------------------------------
// Display info (same calls and output as plainObjects.js)
// ------------------------------------------------------

c1.courseInfo();
c2.courseInfo();

/**
 * Mini Project 1 – Class Notation Version
 *
 * This file re-implements plainObjects.js using
 * ES6 class notation for Course and Assignment.
 * The output is the same as in plainObjects.js.
 */

/**
 * Class representing an assignment in a course.
 */
class Assignment {
    /**
     * @param {string} title   - Title of the assignment
     * @param {string} dueDate - Due date of the assignment
     */
    constructor(title, dueDate) {
        this.title = title;
        this.dueDate = dueDate;
    }

    /**
     * Prints the assignment details.
     * Format matches plainObjects.js.
     */
    printAssignment() {
        console.log('   Title: ' + this.title + ' | Due Date: ' + this.dueDate);
    }
}

/**
 * Class representing a course.
 */
class Course {
    /**
     * @param {string} courseName   - Name of the course
     * @param {string} instructor   - Instructor's name
     * @param {number} creditHours  - Number of credit hours
     * @param {Assignment[]} assignments - Array of Assignment objects
     */
    constructor(courseName, instructor, creditHours, assignments) {
        this.courseName = courseName;
        this.instructor = instructor;
        this.creditHours = creditHours;
        this.assignments = assignments || [];
    }

    /**
     * Prints the course information and all related assignments.
     * Format matches plainObjects.js.
     */
    courseInfo() {
        console.log('Course: ' + this.courseName +
                    ' | Instructor: ' + this.instructor +
                    ' | Credit Hours: ' + this.creditHours);
        console.log('Assignments >>>');
        for (let a of this.assignments) {
            a.printAssignment();
        }
    }
}

// ------------------------------------------------------
// Create Assignment objects (same data as plainObjects.js)
// ------------------------------------------------------

let a1 = new Assignment('Project Proposal', 'Jan 15');
let a2 = new Assignment('Midterm Report', 'Feb 20');
let a3 = new Assignment('Final Report', 'Mar 30');
let a4 = new Assignment('Presentation', 'Apr 10');

// ------------------------------------------------------
// Create Course objects (same data as plainObjects.js)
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

const readline = require("readline-sync");

// Array to store employees
let employees = [
  { name: "Alice", id: "E101" },
  { name: "Bob", id: "E102" },
  { name: "Charlie", id: "E103" }
];

function showMenu() {
  while (true) {
    console.log("\nEmployee Management System");
    console.log("1. Add Employee");
    console.log("2. List Employees");
    console.log("3. Remove Employee");
    console.log("4. Exit");

    const choice = readline.question("Enter your choice: ");

    switch (choice) {
      case "1":
        addEmployee();
        break;
      case "2":
        listEmployees();
        break;
      case "3":
        removeEmployee();
        break;
      case "4":
        console.log("Exiting...");
        return;
      default:
        console.log("Invalid choice. Try again.");
    }
  }
}

function addEmployee() {
  const name = readline.question("Enter employee name: ");
  const id = readline.question("Enter employee ID: ");
  employees.push({ name, id });
  console.log(`Employee ${name} (ID: ${id}) added successfully.`);
}

function listEmployees() {
  console.log("\nEmployee List:");
  employees.forEach((emp, index) => {
    console.log(`${index + 1}. Name: ${emp.name}, ID: ${emp.id}`);
  });
}

function removeEmployee() {
  const id = readline.question("Enter employee ID to remove: ");
  const index = employees.findIndex(emp => emp.id === id);
  if (index !== -1) {
    const removed = employees.splice(index, 1)[0];
    console.log(`Employee ${removed.name} (ID: ${removed.id}) removed successfully.`);
  } else {
    console.log("Employee not found.");
  }
}

// Start app
showMenu();

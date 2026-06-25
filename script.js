var choice = prompt("Welcome to the Area Calculator. \n. Please enter your choice: \n1. Area of a Rectangle \n2. Area of a Triangle \n3. Area of a Circle \n4. Area of a parallelogram");

if (choice == '1') {
    var l = prompt("Enter the length");
    var w = prompt("Enter the width");
    var result = Number(l) * Number(w);
    alert("The area is " + result);
}

if (choice == '2') {
    var h = prompt("Enter the height");
    var b = prompt("Enter the base");
    var result = Number(h) * Number(b) /2;
    alert("The area is " + result);
}
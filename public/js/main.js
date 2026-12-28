let choice = Number(prompt(
    "Welcome to our Bank 🏦\n1. Sign up\n2. Log in\n3. Change password"
));

//let test =    "Welcome to soumbate Bank \n1. Sign up\n2. Log in\n3. Change password"
//console.log(test);
switch (choice) {
    case 1:
        console.log("Sign up");
        break;

    case 2:
        console.log("Log in");
        break;

    case 3:
        console.log("Change password");
        break;

    default:
        console.log("Invalid choice");
}
let users = [];

class User {
  constructor(Namefull, email, age, password) {
    this.Namefull = Namefull;
    this.email = email;
    this.age = age;
    this.password = password;
    this.balance = 0;
    this.history = [];
  }
}

let signUp = () => {
  let Namefull;
  let email;
  let age;
let password;
let passwordConfirmed;
let specialChars = ["@", "#", "-", "+", "*", "/"];
  while (true) {
    Namefull = prompt("Enter your full name:", "taha soumbate");

    if (Namefull === null || Namefull === "exit") {
      return;
    }

    Namefull = Namefull.trim();

    if (Namefull.replaceAll(" ", "").length < 5) {
      console.log("Name must contain at least 5 letters");
      continue;
    }

    if (!/^[a-zA-Z ]+$/.test(Namefull)) {
      console.log("Name must contain only letters and spaces");
      continue;
    }

    Namefull = Namefull.toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    break;
  }

  while (true) {
    email = prompt("Enter your email:", "taha@gmail.com");

    if (email === null || email === "exit") {
      return;
    }

    email = email.trim().toLowerCase();

    if (email.includes(" ")) {
      console.log("Email must not contain spaces");
      continue;
    }

    if (email.length < 10) {
      console.log("Email must contain at least 10 characters");
      continue;
    }
    if (email.split("@").length !== 2) {
      console.log("Email must contain exactly one @");
      continue;
    }
    if (users.some((user) => user.email === email)) {
      console.log("Email already exists");
      continue;
    }
    break;
  }

  while (true) {
    age = prompt("Enter your age:", 18);

    if (age === null || age === "exit") {
      return;
    }

    if (age.includes(" ")) {
      console.log("Age must not contain spaces");
      continue;
    }

    if (age.length === 0 || age.length >= 3) {
      console.log("Age must contain 1 or 2 digits");
      continue;
    }

    if (!/^[0-9]+$/.test(age)) {
      console.log("Age must contain only digits");
      continue;
    }

    age = Number(age);

    if (age <= 17) {
      alert("You must be older than 18 to create an account");
      return;
    }

    break;
  }

  while (true) {
  password = prompt("Enter your password:");

  if (password === null || password === "exit") {
    return;
  }

  if (password.includes(" ")) {
    alert("Password must not contain spaces");
    continue;
  }

  if (password.length < 7) {
    alert("Password must contain at least 7 characters");
    continue;
  }

  if (!specialChars.some((char) => password.includes(char))) {
    alert("Password must contain at least one special character: @ # - + * /");
    continue;
  }

  break;
}
while (true) {
    passwordConfirmed = prompt("Confirm your password:");

if (passwordConfirmed === null || passwordConfirmed === "exit") {
  return;
}

if (passwordConfirmed !== password) {
  alert("Passwords do not match. Registration blocked!");
  continue;
}
break;
  alert(`Full name: ${Namefull}\nEmail: ${email}\n Age: ${age}\n password: ${password}\n passwordConfirmed : ${passwordConfirmed}`);
};
}

while (true) {
  let choice = Number(prompt("Welcome to soumbate Bank \n1. Sign up\n2. Log in\n3. Change password\n4. exit"));

  switch (choice) {
    case 1:
      signUp();
      break;

    case 2:
      console.log("Log in");
      break;

    case 3:
      console.log("Change password");
      break;
    case 4:
      alert("Goodbye see you soon in soumbate Bank");
      break;
    default:
      console.log("Invalid choice");
  }
}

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
      alert("Name must contain at least 5 letters");
      continue;
    }

    if (!/^[a-zA-Z ]+$/.test(Namefull)) {
      alert("Name must contain only letters and spaces");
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
      alert("Email must not contain spaces");
      continue;
    }

    if (email.length < 10) {
      alert("Email must contain at least 10 characters");
      continue;
    }
    if (email.split("@").length !== 2) {
      alert("Email must contain exactly one @");
      continue;
    }
    if (users.some((user) => user.email === email)) {
      alert("Email already exists");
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
      alert("Age must not contain spaces");
      continue;
    }

    if (age.length === 0 || age.length >= 3) {
      alert("Age must contain 1 or 2 digits");
      continue;
    }

    if (!/^[0-9]+$/.test(age)) {
      alert("Age must contain only digits");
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
    password = prompt("Enter your password:", "1234567@");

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
    passwordConfirmed = prompt("Confirm your password:", "1234567@");

    if (passwordConfirmed === null || passwordConfirmed === "exit") {
      return;
    }

    if (passwordConfirmed !== password) {
      alert("Passwords do not match. Registration blocked!");
      continue;
    }
    break;
  }

  let newUser = new User(Namefull, email, age, password);

  users.push(newUser);

  alert(`Account created successfully!

Number of registered users: ${users.length}

Registered users:
${users
  .map(
    (user) => `Full name: ${user.Namefull}
Email: ${user.email}
Age: ${user.age}
Balance: ${user.balance} MAD`,
  )
  .join("\n\n")}`);
};

let logIn = () => {
  let email;
  let password;
  let currentUser;

  while (true) {
    email = prompt("Enter your email:", "taha@gmail.com");

    if (email === null || email === "exit") {
      return;
    }

    email = email.trim().toLowerCase();

    currentUser = users.find((user) => user.email === email);

    if (!currentUser) {
      alert("Email does not exist");
      continue;
    }

    break;
  }

  while (true) {
    password = prompt("Enter your password:", "1234567@");

    if (password === null || password === "exit") {
      return;
    }

    if (password !== currentUser.password) {
      alert("Incorrect password. Please try again!");
      continue;
    }

    break;
  }

  alert(`Login successful!

Welcome back ${currentUser.Namefull}

Your balance: ${currentUser.balance} MAD`);
};

let changePassword = () => {
  let email;
  let currentUser;
  let newPassword;
  let passwordConfirmed;
  let specialChars = ["@", "#", "-", "+", "*", "/"];

  while (true) {
    email = prompt("Enter your registered email:", "taha@gmail.com");

    if (email === null || email === "exit") {
      return;
    }

    email = email.trim().toLowerCase();

    currentUser = users.find((user) => user.email === email);

    if (!currentUser) {
      alert("Email does not exist");
      continue;
    }

    break;
  }

    while (true) {
    newPassword = prompt("Enter your new password:");

    if (newPassword === null || newPassword === "exit") {
      return;
    }

    if (newPassword.includes(" ")) {
      alert("Password must not contain spaces");
      continue;
    }

    if (newPassword.length < 7) {
      alert("Password must contain at least 7 characters");
      continue;
    }

    if (!specialChars.some((char) => newPassword.includes(char))) {
      alert("Password must contain at least one special character: @ # - + * /");
      continue;
    }

    if (newPassword === currentUser.password) {
      alert("New password must be different from the old password");
      continue;
    }

    break;
  }

  let changePassword = () => {
  let email;
  let currentUser;
  let newPassword;
  let passwordConfirmed;
  let specialChars = ["@", "#", "-", "+", "*", "/"];

  while (true) {
    email = prompt("Enter your registered email:", "taha@gmail.com");

    if (email === null || email === "exit") {
      return;
    }

    email = email.trim().toLowerCase();

    currentUser = users.find((user) => user.email === email);

    if (!currentUser) {
      alert("Email does not exist");
      continue;
    }

    break;
  }

  while (true) {
    newPassword = prompt("Enter your new password:");

    if (newPassword === null || newPassword === "exit") {
      return;
    }

    if (newPassword.includes(" ")) {
      alert("Password must not contain spaces");
      continue;
    }

    if (newPassword.length < 7) {
      alert("Password must contain at least 7 characters");
      continue;
    }

    if (!specialChars.some((char) => newPassword.includes(char))) {
      alert("Password must contain at least one special character: @ # - + * /");
      continue;
    }

    if (newPassword === currentUser.password) {
      alert("New password must be different from the old password");
      continue;
    }

    break;
  }

  while (true) {
    passwordConfirmed = prompt("Confirm your new password:");

    if (passwordConfirmed === null || passwordConfirmed === "exit") {
      return;
    }

    if (passwordConfirmed !== newPassword) {
      alert("Passwords do not match. Please try again!");
      continue;
    }

    break;
  }

  currentUser.password = newPassword;

  alert("Password changed successfully!");
};

};


while (true) {
  let choice = Number(prompt("Welcome to soumbate Bank \n1. Sign up\n2. Log in\n3. Change password\n4. exit"));

  switch (choice) {
    case 1:
      signUp();
      break;

    case 2:
      logIn();
      break;

    case 3:
      changePassword();
      break;
    case 4:
      alert("Goodbye see you soon in soumbate Bank");
      break;
    default:
      console.log("Invalid choice");
  }
}

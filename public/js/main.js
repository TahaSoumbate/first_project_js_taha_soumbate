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

  while (true) {
    Namefull = prompt("Enter your full name:");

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

  alert(Namefull);
};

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

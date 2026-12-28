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
  let Namefull = prompt("Enter your full name:");

  if (Namefull === null || Namefull === "exit") {
    return;
  }

  console.log(Namefull);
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





while (true) {
  let choice = Number(prompt("Welcome to soumbate Bank \n1. Sign up\n2. Log in\n3. Change password\n4. exit"));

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
    case 4:
      alert("Goodbye see you soon in soumbate Bank");
      break;
    default:
      console.log("Invalid choice");
  }
  
}

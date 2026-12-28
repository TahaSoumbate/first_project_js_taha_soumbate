# 🏦 Soumbate Bank - JavaScript Project

## 📌 Description

Soumbate Bank is my first JavaScript project. It is a banking simulator that allows users to create an account, log in, change their password, and perform banking operations using JavaScript prompts and alerts.

The objective of this project is to practice JavaScript fundamentals through a real-world simulation.

## 🛠️ Technologies Used

- HTML5
- JavaScript (ES6)
- Git
- GitHub

## 🚀 Features

### 1. Sign Up

Users can create an account by entering their personal information.

#### Full Name
- Remove leading and trailing spaces.
- Capitalize the first letter of each word.
- Convert remaining letters to lowercase.
- Require at least 5 letters excluding spaces.
- Reject numbers and special characters.

#### Email
- Remove leading and trailing spaces.
- Convert email to lowercase.
- Reject spaces in the middle.
- Require at least 10 characters.
- Require exactly one `@`.
- Prevent duplicate emails.

#### Age
- Accept only digits.
- Reject spaces.
- Require one or two digits.
- Require a minimum age of 18.

#### Password
- Require at least 7 characters.
- Reject spaces.
- Require at least one special character from `@ # - + * /`.
- Confirm the password before creating the account.

### 2. Login

- Search for registered users using `.find()`.
- Verify the email and password.
- Display a welcome message.
- Display the current account balance.
- Access the banking services menu.

### 3. Change Password

- Verify that the registered email exists.
- Validate the new password.
- Prevent reuse of the current password.
- Confirm the new password.
- Update the user's password.

### 4. Banking Services

#### Logout

- Exit the banking menu.
- Return to the main menu.

#### Deposit Money

- Deposit a positive amount.
- Maximum deposit of 1000 MAD per transaction.
- Update the account balance.
- Record the transaction in the user's history.

#### Withdraw Money

- Withdraw a positive amount.
- Prevent withdrawals exceeding the available balance.
- Prevent withdrawals from an empty account.
- Update the account balance.
- Record the transaction in the user's history.

#### Take a Loan

- Borrow up to 20% of the available balance.
- Prevent borrowing more than the maximum allowed amount.
- Prevent multiple active loans.
- Add the borrowed amount to the account balance.
- Store the original loan amount and remaining debt.
- Record the loan in the transaction history.

### 5. Transaction Recording

Each successful deposit, withdrawal, and loan is recorded with the following information:

- Transaction type
- Transaction amount
- Updated balance
- Date and time

## 📚 JavaScript Concepts Used

- Variables (`let`)
- Classes and constructors
- Objects and arrays
- Arrow functions
- Parameters and arguments
- Conditional statements (`if`)
- Loops (`while`)
- Switch statements (`switch`)
- Regular expressions (Regex)
- Template literals
- String methods
- Array methods
- Mathematical operations
- Date objects
- Input validation
- `break`, `continue`, and `return`

## 🔧 JavaScript Methods Used

| Method | Purpose |
|--------|---------|
| `.push()` | Add users and transactions to arrays |
| `.find()` | Find a registered user |
| `.some()` | Check for duplicate emails and special characters |
| `.map()` | Transform array elements |
| `.join()` | Combine array elements into a string |
| `.split()` | Split strings into arrays |
| `.trim()` | Remove leading and trailing spaces |
| `.includes()` | Check whether a character exists |
| `.toLowerCase()` | Convert text to lowercase |
| `.toUpperCase()` | Convert text to uppercase |
| `.replaceAll()` | Remove spaces when counting letters |
| `.test()` | Validate input using regular expressions |
| `.toFixed()` | Round monetary values |
| `Math.floor()` | Calculate the maximum allowed loan |
| `Math.round()` | Round numerical values |
| `.toLocaleString()` | Format transaction dates and times |

## 👤 User Class

Each account is created using a JavaScript class.

Each user contains the following properties:

| Property | Description |
|----------|-------------|
| Namefull | User's full name |
| email | User's email |
| age | User's age |
| password | User's password |
| balance | Current account balance |
| history | Transaction records |
| loanAmount | Original borrowed amount |
| loanRemaining | Remaining loan debt |

## 📋 Functions

| Function | Description |
|----------|-------------|
| `signUp()` | Create a new account |
| `logIn()` | Authenticate a registered user |
| `changePassword()` | Update a user's password |
| `bankMenu()` | Display banking services |
| `deposit()` | Deposit money |
| `withdraw()` | Withdraw money |
| `takeLoan()` | Borrow money |

## 💻 How to Run the Project

1. Clone the repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using Live Server or a browser.
4. Choose an option from the main menu.
5. Create an account and log in.
6. Start using the banking services.

Type `exit` during an operation to cancel it and return to the previous menu.

## 💰 Example of Banking Operations

| Operation | Amount | Balance |
|-----------|--------|---------|
| Account creation | 0 MAD | 0 MAD |
| Deposit | +1000 MAD | 1000 MAD |
| Withdrawal | -200 MAD | 800 MAD |
| Loan (20%) | +160 MAD | 960 MAD |

## 📝 Notes

- All monetary transactions use Moroccan Dirhams (MAD).
- Each new account starts with a balance of 0 MAD.
- User information is stored in a JavaScript array.
- Refreshing the browser resets all registered accounts.
- This project is for educational purposes only. Use fake account information and passwords.

## 👨‍💻 Author

**Taha Soumbate**

First JavaScript Project - Individual Work
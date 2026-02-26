const chalk = require("chalk");
const validator = require("validator");
const readline = require("readline");


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter Name: ", (name) => {
  rl.question("Enter Email: ", (email) => {
    rl.question("Enter Website: ", (website) => {

      const isEmailValid = validator.isEmail(email);
      const isWebsiteValid = validator.isURL(website, { require_protocol: true });;

      console.log(chalk.blue("\nStudent Information Validation"));
      console.log("Name:", chalk.yellow(name));

      console.log(
        "Email:",
        isEmailValid
          ? chalk.green(email + " ✔ Valid")
          : chalk.red(email + " ✘ Invalid")
      );

      console.log(
        "Website:",
        isWebsiteValid
          ? chalk.green(website + " ✔ Valid")
          : chalk.red(website + " ✘ Invalid")
      );

      rl.close();
    });
  });
});
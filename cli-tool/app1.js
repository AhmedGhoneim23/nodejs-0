import inquirer from "inquirer";

import { Command } from "commander";
import fs from "fs"

const program = new Command();

const questions = [
    {type:'input', name:'Programming language' , message:'Enter your programming language'},
    {type:'input', name:'Hobby' , message:'Enter your favorite hobby'},
    {type:'input', name:'Book' , message:'Enter your Book'},
    
  ];

program
  .name("string-util")
  .description("CLI to some JavaScript string utilities")
  .version("0.8.0");

program.command("add").action(() => {
  inquirer
  .prompt(questions)
  .then((answers) => {
      
    if(fs.existsSync('example.txt')){
      
      fs.readFile('example.txt', 'utf8', (err, data) => {
     if (err) {
       console.error('Error reading file:', err);
       return;
     }

     const theAdditional = JSON.parse(data);

     theAdditional.push(answers)

     fs.writeFile('example.txt', JSON.stringify(theAdditional), err => {
  if (err) {
    console.error('Error writing file111:', err);
  } else {
    console.table(data)
  }})
   });

  }else{
    fs.writeFile('example.txt', JSON.stringify(answers), err => {
  if (err) {
    console.error('Error writing file:', err);
  } else {
    console.log('success')
  }})
    
    
};
  })
  .catch((error) => {
      console.log(error)
      process.exit()
});
})

program.parse(process.argv);

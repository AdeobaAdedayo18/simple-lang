import { Compiler } from "./Compiler";
import { CompileResult } from "./CompileResult";
import { Instruction } from "./Instruction";
import { Lexer } from "./Lexer";
import { Machine } from "./Machine";
import { Parser } from "./Parser";
import { prettyPrint, prettyPrintStmt } from "./pretty";
import { Stmt } from "./Stmt";
import { Token } from "./Token";

// const source:string = "6+(4*2)/5-3*(4+(4*4+5))";
// const source:string = "8+6*3-(10/2+4)*2";
// const source:string = "let x = 5*2 ;update x to x  + 2; update x to x  *  3; x;";
// const source:string = "let x = 5; if(x<5){ update x to x + 10; let y=5; };x+y;";




// const source:string = `
// fun add(a, b) {
//   let y = a + b;
//   return y;
// }

// let x = invoke add(invoke(1,2), invoke(10,15));
// x;
// `;


// const source = `
//   fun boost(n){
//     let x = n + 1;
//     if(x > 5){
//       update x to x * 2;
//     };
//     return x;
//   }

//   let a = invoke boost(5);
//   let b = invoke boost(a);
//   update b to b + invoke boost(1);

//   if(b > 20){
//     update b to b - a;
//   };
//   b;
// `

// const source = `
//   let x = 5;


//   if (x > 2) {
//     update x to 20;
//     if (x > 10) {
//     update x to 30;
//     }else{
//       update x to 50;
//     };
//   }
//   elif(x>3){
//     update x to 60;
//   }; 


//   x;
// `;


const source = `
  let age = 20;
  let score = 85;
  let result = 0;

  if (age >= 18 and score >= 70) {
    update result to result + 10;

    if (score > 90) {
      update result to result + 20;
    } elif (not score < 80) {
      update result to result + 30;
    } else {
      update result to result + 40;
    };

  } elif (age < 18 or score < 50) {
    update result to result + 50;
  } else {
    update result to result + 60;
  };

  result;
`;

// const source = `
//   let age = 21;
//   let score = 80;
//   let attendance = 75;
//   let balance = 300;
//   let result = 0;

//   if (age >= 18 and score >= 70) {
//     update result to result + 10;
//   } elif (age < 18 or score < 50) {
//     update result to result + 20;
//   } else {
//     update result to result + 30;
//   };

//   if (score == 80 or attendance > 90) {
//     update result to result + 20;
//   } elif (score != 80 and attendance >= 75) {
//     update result to result + 30;
//   } else {
//     update result to result + 40;
//   };

//   if (not balance < 300) {
//     update result to result + 10;
//   } elif (balance <= 300 and attendance != 0) {
//     update result to result + 30;
//   } else {
//     update result to result + 50;
//   };

//   result;
// `;


// const source = `
//   let score = 67;
//   let grade = 0;

//   if (score == 90) {
//     update grade to 5;
//   } elif (score != 80) {
//     update grade to 4;
//   } elif (score >= 70) {
//     update grade to 3;
//   } elif (score >= 60) {
//     update grade to 2;
//   } elif (score >= 50) {
//     update grade to 1;
//   } else {
//     update grade to 0;
//   };

//   grade;
// `;

const tokens:Token[] = new Lexer(source).scanTokens();

tokens.forEach((token, index)=>{
  console.log(token)  
 
})
console.log("=============");

const program:Stmt[] = new Parser(tokens, false).parse()
program.forEach(currentStmt => {  
  prettyPrintStmt(currentStmt,0)
});

console.log("=============");

// prettyPrint(program,0);




const result:CompileResult = new Compiler().compile(program )
result.instructions.forEach((instruction, index)=>{
    console.log(`[${index}] ${JSON.stringify(instruction)}`);
    
})

const finalStack:number[] = new Machine().run(result.instructions)
console.log("Final Stack:", finalStack);























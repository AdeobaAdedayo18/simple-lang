import { Compiler } from "./Compiler";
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
const source:string = "let x = 5; if(x<5){ update x to x + 10; let y=5; };x+y;";
// const source:string = "1+2+3+4";
const tokens:Token[] = new Lexer(source).scanTokens();

// tokens.forEach((token, index)=>{
//   console.log(token)  

// })
// console.log("=============");

const program:Stmt[] = new Parser(tokens, false).parse()
program.forEach(currentStmt => {
  prettyPrintStmt(currentStmt,0)
});
// prettyPrint(program,0);




const instructions:Instruction[] = new Compiler().compile(program)
instructions.forEach((instruction, index)=>{
    console.log(instruction);
    
})

const finalStack:number[] = new Machine().run(instructions)
console.log("Final Stack:", finalStack);



 























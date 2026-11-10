import { Compiler } from "./Compiler";
import { Expr } from "./Expr";
import { Instruction } from "./Instruction";
import { Lexer } from "./Lexer";
import { Machine } from "./Machine";
import { Parser } from "./Parser";
import { Token } from "./Token";
import { visualize } from "./treeVisualizer";

// const source:string = "6+(4*2)/5-3*(4+(4*4+5))";
const source:string = "8+6*3-(10/2+4)*2";
// const source:string = "++++++++++-----------";
// const source:string = "1+2+3+4";
const tokens:Token[] = new Lexer(source).scanTokens();

// tokens.forEach((token, index)=>{
//   console.log(token)  

// })
console.log("=============");

const expression:Expr = new Parser(tokens, false).parse()


 
const prettyPrint=(expr: Expr, indent:number)=>{
    const padding:string = "    ".repeat(indent*2) 
    if(expr.type === "NumberLiteral"){
        console.log(`${padding}Number(${expr.value})`);
        
    }else if (expr.type === "Binary"){
        console.log(`${padding}Binary(${expr.operator.type})`);
        prettyPrint(expr.left, indent+1)
        prettyPrint(expr.right, indent+1)
    }
}
prettyPrint(expression,0);

const instructions:Instruction[] = new Compiler().compile(expression)
instructions.forEach((instruction, index)=>{
    console.log(instruction);
    
})

const finalStack:number[] = new Machine().run(instructions)
console.log("Final Stack:", finalStack);
import { Expr } from "./Expr";
import { Lexer } from "./Lexer";
import { Parser } from "./Parser";
import { Token } from "./Token";
import { visualize } from "./treeVisualizer";

const source:string = "6+(4*2)/5-3";
// const source:string = "++++++++++-----------";
const tokens:Token[] = new Lexer(source).scanTokens();

tokens.forEach((token, index)=>{
  console.log(token)  

})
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
import { Lexer } from "./Lexer";
import { Token } from "./Token";

const source:string = "6 + (4*2)/5 -   3";
// const source:string = "++++++++++-----------";
const tokens:Token[] = new Lexer(source).scanTokens();

tokens.forEach((token, index)=>{
  console.log(token)  
})
 
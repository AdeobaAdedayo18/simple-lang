import { Lexer } from "./Lexer";
import { Token } from "./Token";

const source:string = "6 + 4";
const tokens:Token[] = new Lexer(source).scanTokens();

console.log(tokens);
 
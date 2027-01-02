import { Compiler } from "../Compiler";
import { CompileResult } from "../CompileResult";
import { Lexer } from "../Lexer";
import { Machine } from "../Machine";
import { Parser } from "../Parser";
import { Stmt } from "../Stmt";
import { Token } from "../Token";
import { testCases } from "./testcases";
import "../array";


const score: Record<number, string> = {} 
let missed = 0;


testCases.forEach(testCase => {
    console.log(`=========EXECUTING TEST ${testCase.id}==========`);
    
    const tokens:Token[] = new Lexer(testCase.source).scanTokens();
    
    const program:Stmt[] = new Parser(tokens, false).parse()
    
    const result:CompileResult = new Compiler().compile(program)
    
    const finalStack:number[] = new Machine().run(result.instructions)
    console.log(finalStack);
    console.log(testCase.finalOutput);
    console.log([1, 2, [3, 4]].equals([1, 2, [3, 2]]) === false);
    
    
if(!Array.prototype.equals)
    console.warn("Overriding existing Array.prototype.equals. Possible causes: New API defines the method, there's a framework conflict or you've got double inclusions in your code.");
// attach the .equals method to Array's prototype to call it on any array
    if(finalStack.equals(testCase.finalOutput)){
        score[testCase.id] = "Passed"
    }else{
       score[testCase.id] = "Failed" 
       missed++;
    }    
});



console.log("=====TEST SUMMARY========");
Object.entries(score).forEach((key, value) => {
    console.log(` ${key} ${value}`);
    
});

console.log(`Passed: ${testCases.length - missed}`);
console.log(`Failed: ${missed}`);


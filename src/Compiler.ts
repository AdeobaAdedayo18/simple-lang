import { Expr } from "./Expr";
import { Instruction } from "./Instruction";
import { Token, TokenType } from "./Token";

export class Compiler{

    constructor(){}

    compile(expr: Expr): Instruction[]{
        let instructions:Instruction[] = []
        this.emit(expr, instructions)
        return instructions
    }

    private emit(expr:Expr, instructions: Instruction[]){
        if(expr.type === "NumberLiteral"){
            instructions.push({type:"PushInt", value:expr.value})
        }
        if(expr.type === "Binary"){
            this.emit(expr.left, instructions)
            this.emit(expr.right, instructions)
            instructions.push(this.instructionForOperator(expr.operator))
        }
    }

    private instructionForOperator(operator: Token): Instruction{
        if(operator.type === TokenType.PLUS){
            return {type: "Add"}
        }else if(operator.type ===  TokenType.MINUS){
            return {type:"Sub"}
        }else if(operator.type === TokenType.STAR){
            return {type:"Mul"}
        }else if(operator.type === TokenType.SLASH){
            return {type:"Div"}
        }else{
            throw new Error(`Invalid operator ${operator}`)
        }
    }
}
import { Expr } from "./Expr";
import { Instruction } from "./Instruction";
import { Stmt } from "./Stmt";
import { Token, TokenType } from "./Token";

export interface LocalDict{
    [key:string]:number
}

export class Compiler{

    constructor(){}

    private locals:LocalDict = {}
    private nextLocalSlot:number = 0
    compile(statements: Stmt[]): Instruction[]{
        let instructions:Instruction[] = []
        statements.forEach(statement => {
        this.emitStmt(statement, instructions)
        });
        return instructions
    }

    private emitStmt(stmt:Stmt, instructions:Instruction[]){
        if(stmt.type === "ExpressionStmt"){
            this.emit(stmt.expression, instructions)
        }

        if(stmt.type === "VarDeclaration"){
            if(this.locals[stmt.name] !=undefined){
                throw new Error("Duplicate definition of variable detected "+stmt.name)
            }
            this.emit(stmt.initializer, instructions)
            const slot = this.nextLocalSlot
            this.nextLocalSlot++
            this.locals[stmt.name] = slot;
            
            instructions.push({type:"StoreLocal", slot})
        }
        if(stmt.type === "UpdateVarStmt"){
            if(this.locals[stmt.name] ==undefined){
                throw new Error("You cannot update a variable you have not declared")
            }
            this.emit(stmt.value, instructions)
            const slot = this.locals[stmt.name]!            
            instructions.push({type:"StoreLocal", slot})
        }

/*      instructions before the if statement  
        instructions needed to evaluate the condition of the if statement
        jump if false instruction
        instructions for each statement in the body of the if-statement{..}
        target jump location
        
*/
        if(stmt.type === "IfStmt"){
            this.emit(stmt.condition, instructions)
            const jumpInstructionIndex:number = instructions.length

            instructions.push({type:"JumpIfFalse", target:999})

            stmt.body.forEach((bodyStatement:Stmt) => {
                this.emitStmt(bodyStatement, instructions)
            });
            const realJumpLocation:number = instructions.length
            instructions[jumpInstructionIndex] = {type:"JumpIfFalse", target: realJumpLocation}
        }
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
        if(expr.type === "Variable"){
            const slot:number|undefined = this.locals[expr.name]
            if(slot == null){
                throw new Error("Referencing undefined variable "+expr.name)
            }

            instructions.push({type:"LoadLocal", slot})

        }
    }

    private instructionForOperator(operator: Token): Instruction{
        if(operator.type === TokenType.PLUS){
            return {type: "Add"}
        }else if(operator.type ===  TokenType.MINUS){
            return {type:"Sub"}
        }else if(operator.type === TokenType.STAR){
            return {type:"Mul"}
        }
        else if(operator.type === TokenType.SLASH){
            return {type:"Div"}
        }
        else if(operator.type === TokenType.LESS_THAN){
            return {type:"LessThan"}
        }
        else if(operator.type === TokenType.LESS_THAN_EQAUL){
            return {type:"LessThanEqual"}
        }
        else if(operator.type === TokenType.GREATER_THAN){
            return {type:"GreaterThan"}
        }
        else if(operator.type === TokenType.GREATER_THAN_EQUAL){
            return {type:"GreaterThanEqual"}
        }else{
            throw new Error(`Invalid operator ${operator}`)
        }
    }
}
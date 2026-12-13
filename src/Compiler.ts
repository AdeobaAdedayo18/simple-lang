import { Expr } from "./Expr";
import { FunctionDefinition } from "./FunctionDefinition";
import { Instruction } from "./Instruction";
import { Stmt } from "./Stmt";
import { Token, TokenType } from "./Token";

export interface LocalDict{
    [key:string]:number
}

interface FunctionParameterDict{
    [key:string]:string[]
}
interface FunctionDict{
    [key:string]:FunctionDefinition
}



interface LocalContext{
    locals:LocalDict
    nextLocalSlot:number
    isFunctionBody: boolean   
}

export interface CompileResult{
    instructions: Instruction[]
    functions: FunctionDict

}


export class Compiler{

    constructor(){}
    private functionParameters:FunctionParameterDict = {}
    private functions: FunctionDict = {}



    compile(statements: Stmt[]): CompileResult{
        const mainContext: LocalContext= {locals:{}, nextLocalSlot:0, isFunctionBody:false}
        let instructions:Instruction[] = []

        //Register function declaration
        statements.forEach(statement=>{
            if(statement.type =="FunDeclarationStmt"){
                this.registerSignature(statement)
            }
        })


        //Parse function bodies
        statements.forEach(statement=>{
            if(statement.type =="FunDeclarationStmt"){
                this.emitFunctionDeclaration(statement)
            }
        })


        statements.forEach(statement => {
            if(statement.type != "FunDeclarationStmt"){
                this.emitStmt(statement, instructions, mainContext)        
            }
        });
        return {instructions: instructions, functions: this.functions}
    }


private emitFunctionDeclaration(stmt: Stmt){
    if(stmt.type === "FunDeclarationStmt"){
        if(stmt.body[-1]?.type !== "ReturnStmt"){
            throw new Error("Functions need to end with a return statement.")
        }

        const functionInstructions: Instruction[] = []
        const functionContext:LocalContext = {locals:{}, nextLocalSlot:0, isFunctionBody:true}

        stmt.parameters.forEach((parameter:string)=>{
            if(functionContext.locals[parameter] != undefined){
                throw new Error("Duplicate param definition")
            }

            const slot = functionContext.nextLocalSlot
            functionContext.nextLocalSlot++

            functionContext.locals[parameter] = slot
        })


        stmt.body.forEach(bodyStatement=>{
            this.emitStmt(bodyStatement, functionInstructions, functionContext)
        })

        this.functions[stmt.name] = {
            name:stmt.name,
            parameters:stmt.parameters,
            instructions:functionInstructions
        }
    }
}


    private registerSignature(stmt: Stmt){
        if(stmt.type == "FunDeclarationStmt"){
            if(this.functionParameters[stmt.name] != undefined){
                throw new Error("Duplicate function declaration "+stmt.name)
            }

            const seenParameters:string[] = []
            stmt.parameters.forEach((parameter:string)=>{
                if(seenParameters.includes(parameter)){
                    throw new Error("Duplicate param definition in function")
                }

                //TODO: Check if this part is needed
                seenParameters.push(parameter)

                
            })

            this.functionParameters[stmt.name] = stmt.parameters
        }
    }

    private emitStmt(stmt:Stmt, instructions:Instruction[], context:LocalContext){
        if(stmt.type === "ExpressionStmt"){
            this.emit(stmt.expression, instructions, context)
        }

        if(stmt.type === "VarDeclaration"){
            if(context.locals[stmt.name] !=undefined){
                throw new Error("Duplicate definition of variable detected "+stmt.name)
            }
            this.emit(stmt.initializer, instructions, context)
            const slot = context.nextLocalSlot
            context.nextLocalSlot++
            context.locals[stmt.name] = slot;
            
            instructions.push({type:"StoreLocal", slot})
        }

        if(stmt.type === "UpdateVarStmt"){
            if(context.locals[stmt.name] ==undefined){
                throw new Error("You cannot update a variable you have not declared")
            }
            this.emit(stmt.value, instructions, context)
            const slot = context.locals[stmt.name]!            
            instructions.push({type:"StoreLocal", slot})
        }

/*      instructions before the if statement  
        instructions needed to evaluate the condition of the if statement
        jump if false instruction
        instructions for each statement in the body of the if-statement{..}
        target jump location
        
*/
        if(stmt.type === "IfStmt"){
            this.emit(stmt.condition, instructions, context)
            const jumpInstructionIndex:number = instructions.length

            instructions.push({type:"JumpIfFalse", target:999})

            stmt.body.forEach((bodyStatement:Stmt) => {
                this.emitStmt(bodyStatement, instructions, context)
            });
            const realJumpLocation:number = instructions.length
            instructions[jumpInstructionIndex] = {type:"JumpIfFalse", target: realJumpLocation}
        }

        if(stmt.type ==="FunDeclarationStmt"){
            throw new Error("Functions can only be decalred at the top level")
        }

        if(stmt.type ==="ReturnStmt"){
            if(!context.isFunctionBody){
                throw new Error("Return statements may only appear within the body of a context")
            }

            this.emit(stmt.value, instructions, context)
            instructions.push({type:"Return"})
        }


    }

    private emit(expr:Expr, instructions: Instruction[], context:LocalContext){
        if(expr.type === "NumberLiteral"){
            instructions.push({type:"PushInt", value:expr.value})
        }
        if(expr.type === "Binary"){
            this.emit(expr.left, instructions, context)
            this.emit(expr.right, instructions, context)
            instructions.push(this.instructionForOperator(expr.operator))
        }
        if(expr.type === "Variable"){
            const slot:number|undefined = context.locals[expr.name]
            if(slot == null){
                throw new Error("Referencing undefined variable "+expr.name)
            }

            instructions.push({type:"LoadLocal", slot})

        }

        if(expr.type === "FunctionCall"){
            const parameters = this.functionParameters[expr.name]

            if(parameters == undefined){
                throw new Error("Calling unknown function")
            }
            if(parameters.length !== expr.arguments.length){
                throw new Error("FUnction expected a different number of args than it received")

            }

            expr.arguments.forEach(argument => {
                this.emit(argument, instructions, context)
            });

            instructions.push({type:"Call", name: expr.name, arity: arguments.length})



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
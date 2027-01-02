import { CompileResult } from "./CompileResult";
import { Expr } from "./Expr";
import { Instruction } from "./Instruction";
import { Stmt } from "./Stmt";
import { Token, TokenType } from "./Token";

export interface LocalDict{
    [key:string]:number
}

interface FunctionParameterDict{
    [key:string]:string[]
}

interface LocalContext{
    locals:LocalDict
    nextLocalSlot:number
    isFunctionBody: boolean   
}


interface FunctionSignature{
    parameters: string[]
    address:number 
}

interface PendingFunctionCall{
    name:string;
    instructionIndex:number
    arity:number
}


export class Compiler{

    constructor(){}

    private functionSignatures: Record<string, FunctionSignature> = {}
    private pendingFunctionCalls: PendingFunctionCall[] = []
    



    compile(statements: Stmt[]): CompileResult{
        const mainContext: LocalContext= {locals:{}, nextLocalSlot:0, isFunctionBody:false}
        let instructions:Instruction[] = []
        instructions.push({type:"Jump", target:999})

        //Register function declaration
        statements.forEach(statement=>{
            if(statement.type =="FunDeclarationStmt"){
                this.registerSignature(statement)
            }
        })
                
        
        //Parse function bodies
        statements.forEach(statement=>{
            if(statement.type =="FunDeclarationStmt"){
                this.setFunctionAddress(statement.name, instructions.length)
                this.emitFunctionDeclaration(statement, instructions)
            }
        })

        instructions[0] = {type:"Jump", target: instructions.length}


        statements.forEach(statement => {
            if(statement.type != "FunDeclarationStmt"){
                this.emitStmt(statement, instructions, mainContext)        
            }
        });
 
        this.patchFunctionCalls(instructions)
        return {instructions}
    }


    private patchFunctionCalls(instructions: Instruction[]){
        this.pendingFunctionCalls.forEach((pendingCall: PendingFunctionCall)=>{
            const signature = this.functionSignatures[pendingCall.name]
            if(!signature){
                throw new Error("Unreachable")
            }

            instructions[pendingCall.instructionIndex] = {type:"Call", name: signature.address, arity:pendingCall.arity }
        })
    }


    private setFunctionAddress(name:string, address:number){
        const signature:FunctionSignature = this.functionSignatures[name]!
        if(!signature){
            throw new Error("Shouldn't be possible");
        }

        signature.address = address
    }

    private emitFunctionDeclaration(stmt: Stmt, instructions:Instruction[]){
        if(stmt.type === "FunDeclarationStmt"){
            if(stmt.body.at(-1)?.type != "ReturnStmt"){
                throw new Error("Functions need to end with a return statement.")
            }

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
                this.emitStmt(bodyStatement, instructions, functionContext)
            })
        }
    }

    private registerSignature(stmt: Stmt){
        if(stmt.type == "FunDeclarationStmt"){
            if(this.functionSignatures[stmt.name] != undefined){
                throw new Error("Duplicate function declaration ")
            }

            const seenParameters:string[] = []
            stmt.parameters.forEach((parameter:string)=>{
                if(seenParameters.includes(parameter)){
                    throw new Error("Duplicate param definition in function")
                }                
            })



            this.functionSignatures[stmt.name] = {address: -1, parameters: stmt.parameters}
            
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

            instructions.push({type:"JumpIfFalse", target:999, name:"if", conditionalLevel: stmt.conditionalLevel})
            

            stmt.body.forEach((bodyStatement:Stmt) => {
                this.emitStmt(bodyStatement, instructions, context)
            });
            
            const realJumpLocation:number = instructions.length
            instructions[jumpInstructionIndex] = {type:"JumpIfFalse", target: realJumpLocation, name:"if", conditionalLevel: stmt.conditionalLevel}
            

        }

        if(stmt.type === "ElifStmt"){
            this.emit(stmt.condition, instructions, context)
            const jumpInstructionIndex:number = instructions.length

            instructions.push({type:"JumpIfFalse", target:999, name:"elif", conditionalLevel: stmt.conditionalLevel})
            

            stmt.body.forEach((bodyStatement:Stmt) => {
                this.emitStmt(bodyStatement, instructions, context)
            });
            
            const realJumpLocation:number = instructions.length
            instructions[jumpInstructionIndex] = {type:"JumpIfFalse", target: realJumpLocation, name:"elif", conditionalLevel: stmt.conditionalLevel}
            

        }

        if(stmt.type === "ElseStmt"){
            const jumpInstructionIndex:number = instructions.length
            instructions.push({type:"JumpIfTrue", target:999, conditionalLevel: stmt.conditionalLevel})

            stmt.body.forEach((bodyStatement:Stmt) => {
                this.emitStmt(bodyStatement, instructions, context)
            });

            const realJumpLocation:number = instructions.length
            instructions[jumpInstructionIndex] = {type:"JumpIfTrue", target: realJumpLocation, conditionalLevel: stmt.conditionalLevel}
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
        if(expr.type === "Unary"){
            this.emit(expr.operand, instructions, context)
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
            const signature:FunctionSignature|undefined = this.functionSignatures[expr.name]
            if(!signature){
                throw new Error("Calling unkown functin")
            }

            if(signature.parameters.length !== expr.arguments.length){
                throw new Error("Function expected a different number of args than it received")

            }

            expr.arguments.forEach(argument => {
                this.emit(argument, instructions, context)
                console.log(`Argument ${JSON.stringify(argument)}`);
                
            });

            if(signature.address > 0){
                instructions.push({type:"Call", name: signature.address, arity: signature.parameters.length})
            }else{
                this.pendingFunctionCalls.push({name: expr.name, instructionIndex:instructions.length, arity: expr.arguments.length})
                instructions.push({type:"Call", name: 999, arity:999})
            } 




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
        }
        else if(operator.type === TokenType.EQUALS){
            return {type:"Equals"}
        }
        else if(operator.type === TokenType.NOT_EQUAL){
            return {type:"NotEqual"}
        }
        else if(operator.type === TokenType.AND){
            return {type:"And"}
        }
        else if(operator.type === TokenType.OR){
            return {type:"Or"}
        }
        else if(operator.type === TokenType.NOT){
            return {type:"Not"}
        }
        else{
            throw new Error(`Invalid operator ${operator}`)
        }
    }
}
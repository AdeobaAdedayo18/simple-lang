import { Expr } from "./Expr";
import { Stmt } from "./Stmt";

export const prettyPrintStmt =(stmt: Stmt, indent:number)=>{
    const padding:string = "    ".repeat(indent*2) 
    if(stmt.type === "VarDeclaration"){
        console.log(`${padding}VarDeclaration named ${stmt.name}`);
        prettyPrint(stmt.initializer, indent+1);
        
        
    }else if (stmt.type === "ExpressionStmt"){
        console.log(`${padding}ExpressionStmt`);
        prettyPrint(stmt.expression, indent+1)
        
    }else if(stmt.type === "UpdateVarStmt"){
        console.log(`${padding} VarUpdate name ${stmt.name}`);
        prettyPrint(stmt.value, indent+1)
        
    }else if(stmt.type === "IfStmt"){
        console.log(`${padding} IF statement`);
        console.log(`${padding} Condition`);
        prettyPrint(stmt.condition, indent+2);
        console.log(`${padding} Body`);
        stmt.body.forEach((bodyStatement)=>{
            prettyPrintStmt(bodyStatement, indent+2)
        })
        
    }
} 
export const prettyPrint=(expr: Expr, indent:number)=>{
    const padding:string = "    ".repeat(indent*2) 
    if(expr.type === "NumberLiteral"){
        console.log(`${padding}Number(${expr.value})`);
        
    }else if (expr.type === "Binary"){
        console.log(`${padding}Binary(${expr.operator.type})`);
        prettyPrint(expr.left, indent+1)
        prettyPrint(expr.right, indent+1)
    }else if(expr.type === "Variable"){
      console.log(`${padding}Variable named ${expr.name}`);
      
    }
}
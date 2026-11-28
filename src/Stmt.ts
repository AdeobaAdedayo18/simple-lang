import { Expr } from "./Expr";

export type Stmt = VarDeclaration | ExpressionStmt | UpdateVarStmt;


interface VarDeclaration{
    type: "VarDeclaration"
    name:string,
    initializer:Expr
}
interface UpdateVarStmt{
    type: "UpdateVarStmt"
    name:string,
    value:Expr
}

interface ExpressionStmt{
    type: "ExpressionStmt"
    expression:Expr
}
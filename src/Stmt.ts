import { Expr } from "./Expr";

export type Stmt = VarDeclaration | ExpressionStmt;


interface VarDeclaration{
    type: "VarDeclaration"
    name:string,
    initializer:Expr
}

interface ExpressionStmt{
    type: "ExpressionStmt"
    expression:Expr
}
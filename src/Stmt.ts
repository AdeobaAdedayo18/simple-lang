import { Expr } from "./Expr";

export type Stmt =
  | VarDeclaration
  | ExpressionStmt
  | UpdateVarStmt
  | IfStmt
  | ElseStmt
  | ElifStmt
  | FunDeclarationStmt
  | ReturnStmt;

interface VarDeclaration {
  type: "VarDeclaration";
  name: string;
  initializer: Expr;
}
interface UpdateVarStmt {
  type: "UpdateVarStmt";
  name: string;
  value: Expr;
}

interface FunDeclarationStmt {
  type: "FunDeclarationStmt";
  name: string;
  parameters: string[];
  body: Stmt[];
}
interface ReturnStmt {
  type: "ReturnStmt";
  value: Expr;
}

interface ExpressionStmt {
  type: "ExpressionStmt";
  expression: Expr;
}

interface IfStmt {
  type: "IfStmt";
  condition: Expr;
  body: Stmt[];
  conditionalLevel:number;
}

interface ElifStmt {
  type: "ElifStmt";
  condition: Expr;
  body: Stmt[];
  conditionalLevel:number;

}

interface ElseStmt {
  type: "ElseStmt";
  body: Stmt[];
  conditionalLevel:number

}

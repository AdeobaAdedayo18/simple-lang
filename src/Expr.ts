import { Token } from "./Token";

export type Expr = NumberLiteral | Unary | Binary | Variable | FunctionCall;

interface NumberLiteral {
  type: "NumberLiteral";
  value: number;
}

interface Binary {
  type: "Binary";
  left: Expr;
  operator: Token;
  right: Expr;
}

interface Unary {
  type: "Unary";
  operand: Expr;
  operator: Token;
}

interface FunctionCall {
  type: "FunctionCall";
  name: string;
  arguments: Expr[];
}

interface Variable {
  type: "Variable";
  name: string;
}

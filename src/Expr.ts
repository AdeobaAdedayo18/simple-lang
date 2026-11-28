import { Token } from "./Token";

export type Expr = NumberLiteral | Binary | Variable;

interface NumberLiteral{
    type: 'NumberLiteral';
    value:number;
}

interface Binary{
    type: 'Binary'
    left: Expr,
    operator: Token,
    right: Expr
}

interface Variable{
    type:"Variable"
    name:string
}
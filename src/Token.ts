/**
 * E -> T('+'|'-' T)*
 * T -> F('*' | '/' F)*
 * F -> INTEGER | '(' E ')'
 * 
 */

// export enum TokenType{
//     NUMBER,
//     PLUS,
//     MINUS,
//     STAR,
//     SLASH,
//     OPEN_PARANTHESIS,
//     CLOSE_PARENTHESIS,
//     END_OF_FILE,
//     LET,
//     IDENTIFIER,
//     EQUAL,
//     SEMICOLON,
//     UPDATE,
// }
export enum TokenType{
    NUMBER="number",
    PLUS="plus",
    MINUS="minus",
    STAR="star",
    SLASH="slash",
    OPEN_PARANTHESIS="openParen",
    CLOSE_PARENTHESIS="closeParen",
    END_OF_FILE="eof",
    LET="let",
    IDENTIFIER="identifier",
    EQUAL="equal",
    SEMICOLON="semicolon",
    UPDATE="update",
    TO="to",
    LESS_THAN ="lessthan",
    LESS_THAN_EQAUL ="lessthanequal",
    GREATER_THAN="greaterthan",
    GREATER_THAN_EQUAL="greaterthanequal",
    EQUALS="equals",
    NOT_EQUAL="noteqaul",
    AND="and",
    OR="or",
    NOT="not",
    OPEN_BRACE="openbrace",
    CLOSE_BRACE="closebrace",
    IF="if",
    ELSE="else",
    ELIF="elif",
    FUN="function",
    INVOKE="invoke",
    COMMA="comma",
    RETURN="return",
    
}

export class Token{
    type: TokenType
    literal: string

    constructor(type:TokenType, literal:string = ""){
        this.type = type
        this.literal = literal
    }




}
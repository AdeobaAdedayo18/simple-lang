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
//     END_OF_FILE
// }
export enum TokenType{
    NUMBER="number",
    PLUS="plus",
    MINUS="minus",
    STAR="star",
    SLASH="slash",
    OPEN_PARANTHESIS="openParen",
    CLOSE_PARENTHESIS="closeParen",
    END_OF_FILE="eof"
}

export class Token{
    type: TokenType
    literal: string

    constructor(type:TokenType, literal:string = ""){
        this.type = type
        this.literal = literal
    }




}
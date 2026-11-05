// E -> E+T
// E -> E-T
// E -> T

// T-> T*F
// T->T/F
// T->F

// F-> integer
// F-> (E)

export enum TokenType{
    NUMBER="number",
    PLUS="plus",
    MINUS="minus",
    STAR="star",
    SLASH="slash",
    OPEN_PARANTHESIS="open_parenthesis",
    CLOSE_PARENTHESIS="close_parenthesis"
}

export class Token{
    type: TokenType
    literal: string

    constructor(type:TokenType, literal:string = ""){
        this.type = type
        this.literal = literal
    }




}
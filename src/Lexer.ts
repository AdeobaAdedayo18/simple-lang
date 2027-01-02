import { Token, TokenType } from "./Token";

export class Lexer {
  private tokens: Token[] = [];
  private currentPosition: number = 0;
  private input: string = "";
  constructor(input: string) {
    this.input = input;
  }

  private advance(): string {
    let returnCharacter = this.input.charAt(this.currentPosition);
    this.currentPosition++;
    return returnCharacter;
  }

  private isAtEnd(): boolean {
    return this.currentPosition >= this.input.length;
  }

  private peek(): string {
    if (this.isAtEnd()) {
      return "d";
    }

    return this.input[this.currentPosition] ?? "";
  }

  private scanNumber() {
    const startingPositionOfNumber = this.currentPosition - 1;
    while (Number.isInteger(parseInt(this.peek()))) {
      this.advance();
    }
    this.tokens.push(
      new Token(
        TokenType.NUMBER,
        this.input.substring(startingPositionOfNumber, this.currentPosition),
      ),
    );
  }

  private scanRelationalOperator(){
    const startingPosition = this.currentPosition-1;
    while (this.peek().toLocaleLowerCase().match(/=/i)) {
      this.advance();
    }

    let operator = this.input.substring(startingPosition, this.currentPosition)
    if (operator === ">=") {
      this.tokens.push(new Token(TokenType.GREATER_THAN_EQUAL));
    }else if(operator==="<="){
      this.tokens.push(new Token(TokenType.LESS_THAN_EQAUL))
    }else if(operator === ">"){
      this.tokens.push(new Token(TokenType.GREATER_THAN))
    }else if(operator === "<"){
      this.tokens.push(new Token(TokenType.LESS_THAN))
    }

  }


    private scanEqualsOperator(){
    const startingPosition = this.currentPosition-1;
    while (this.peek().toLocaleLowerCase().match(/=/i)) {
      this.advance();
    }

    let operator = this.input.substring(startingPosition, this.currentPosition)
    if (operator === "==") {
      this.tokens.push(new Token(TokenType.EQUALS));
    }else if(operator==="="){
      this.tokens.push(new Token(TokenType.EQUAL))
    }

  }

  private scanExclamationOperator(){
    const startingPosition = this.currentPosition-1;
    while (this.peek().toLocaleLowerCase().match(/=/i)) {
      this.advance();
    }

    let operator = this.input.substring(startingPosition, this.currentPosition)
    if (operator === "!=") {
      this.tokens.push(new Token(TokenType.NOT_EQUAL));
    }else if(operator==="="){
      this.tokens.push(new Token(TokenType.EQUAL))
    }

  }
  private scanIdentifier() {
    const startingPosition = this.currentPosition - 1;
    while (this.peek().toLocaleLowerCase().match(/[a-z]/i)) {
      this.advance();
    }

    let literal = this.input.substring(startingPosition, this.currentPosition);
    if(literal === "if"){
      this.tokens.push(new Token(TokenType.IF))
    }
    else if(literal === "elif"){
      this.tokens.push(new Token(TokenType.ELIF))
    }
    else if(literal === "else"){
      this.tokens.push(new Token(TokenType.ELSE))
    }
    else if (literal === "let") {
      this.tokens.push(new Token(TokenType.LET));
    }else if(literal==="update"){
      this.tokens.push(new Token(TokenType.UPDATE))
    }
    else if(literal === "to"){
      this.tokens.push(new Token(TokenType.TO))
    }
    else if(literal === "fun"){
      this.tokens.push(new Token(TokenType.FUN))
    }
    else if(literal === "invoke"){
      this.tokens.push(new Token(TokenType.INVOKE))
    }
    else if(literal === "return"){
      this.tokens.push(new Token(TokenType.RETURN))
    }
    else if(literal === "and"){
      this.tokens.push(new Token(TokenType.AND))
    }
    else if(literal === "or"){
      this.tokens.push(new Token(TokenType.OR))
    }
    else if(literal === "not"){
      this.tokens.push(new Token(TokenType.NOT))
    }
    else {
        this.tokens.push(new Token(TokenType.IDENTIFIER, literal))
    }
  }
  private scanNextToken() {
    let currentCharacter: string = this.advance();
    if(currentCharacter == "{"){
      this.tokens.push(new Token(TokenType.OPEN_BRACE))
    }
    else if(currentCharacter == "}"){
      this.tokens.push(new Token(TokenType.CLOSE_BRACE))
    }
    else if(currentCharacter == ","){
      this.tokens.push(new Token(TokenType.COMMA))
    }
    else if (currentCharacter == "=") {
      this.scanEqualsOperator()
    } else if (currentCharacter == "!") {
      this.scanExclamationOperator()
    } else if (currentCharacter == ";") {
      this.tokens.push(new Token(TokenType.SEMICOLON));
    } else if (currentCharacter === "(") {
      this.tokens.push(new Token(TokenType.OPEN_PARANTHESIS));
    } else if (currentCharacter === ")") {
      this.tokens.push(new Token(TokenType.CLOSE_PARENTHESIS));
    } else if (currentCharacter === "+") {
      this.tokens.push(new Token(TokenType.PLUS));
    } else if (currentCharacter === "-") {
      this.tokens.push(new Token(TokenType.MINUS));
    } else if (currentCharacter === "*") {
      this.tokens.push(new Token(TokenType.STAR));
    } 
    else if (currentCharacter === "/") {
      this.tokens.push(new Token(TokenType.SLASH));
    } 
    else if (currentCharacter === "<" || currentCharacter===">") {
      this.scanRelationalOperator();
    } 
    
    else if (Number.isInteger(parseInt(currentCharacter))) {
      this.scanNumber();
    } else if (
      currentCharacter == " " ||
      currentCharacter == "\n" ||
      currentCharacter == "\t" ||
      currentCharacter == "/r"
    ) {
      //Ignore whitespace
    } else if (
      currentCharacter &&
      currentCharacter.toLowerCase().match(/[a-z]/i)
    ) {
      this.scanIdentifier();
    } else {
      console.log(`Unexpected erro: ${currentCharacter}`);

      throw new Error(`Unexpected erro: ${currentCharacter}`);
    }
  }
  //Top level function for taking the input and finding all of the tokens, handling whitespace
  scanTokens(): Token[] {
    while (!this.isAtEnd()) {
      this.scanNextToken();
    }
    this.tokens.push(new Token(TokenType.END_OF_FILE));
    return this.tokens;
  }
}

import { Expr } from "./Expr";
import { Token, TokenType } from "./Token";

export class Parser {
  private tokens: Token[];
  private currentPosition: number = 0;
  private enableTracking: boolean = true;
  constructor(tokens: Token[], enableTracking: boolean = true) {
    this.tokens = tokens;
    this.enableTracking = enableTracking;
  }

  private log(stmt: string): void {
    if (this.enableTracking) {
      console.log(stmt);
    }
  }

  parse(): Expr {
    this.log("parse() Top level public parse function called");
    const expression: Expr = this.parseExpression();
    this.log("parse() done parsing expxression, verifying EOF exists");
    this.consume(
      TokenType.END_OF_FILE,
      "Expected EOF to terminate the program",
    );
    return expression;
  }

  private parseExpression(): Expr {
    this.log("parseExpression() called, will start by parsing term()");
    let workingExpression: Expr = this.parseTerm();
    this.log(
      "parseExpression() done parsing term now checking for + = then Term",
    );

    while (this.match([TokenType.PLUS, TokenType.MINUS])) {
      this.log(
        `parseExpression() found a ${this.previous()}, will parse term again`,
      );
      const operator: Token = this.previous();
      const parsedTerm: Expr = this.parseTerm();
      //Left unfolding that maintains left-to-right execution of terms of the same precedence
      workingExpression = {
        type: "Binary",
        left: workingExpression,
        operator: operator,
        right: parsedTerm,
      };
    }
    return workingExpression;
  }

  private parseTerm(): Expr {
    this.log("parseTerm() called, will start by calling parseFactor()");
    let workingExpression: Expr = this.parseFactor();
    this.log(
      "parseTerm() done parsing factor now checking for * or /  Term",
    );

    while (this.match([TokenType.STAR, TokenType.SLASH])) {
              this.log(
        `parseTerm() found a ${this.previous()}, will parse term again`,
      );
      const operator: Token = this.previous();
      const parsedFactor: Expr = this.parseFactor();
      workingExpression = {
        type: "Binary",
        left: workingExpression,
        operator: operator,
        right: parsedFactor,
      };
    }

    return workingExpression;
  }

  private parseFactor(): Expr {
    //Case 1: Integer
    this.log("Parse factor called")

    if (this.match([TokenType.NUMBER])) {
        this.log(  `parseFactor() matched a ${this.previous()}, will return literal`)
      return {
        type: "NumberLiteral",
        value: parseInt(this.previous().literal),
      };
    }

    //Case 2:  ( E )
    if (this.match([TokenType.OPEN_PARANTHESIS])) {
      //parse expression
              this.log(  `parseFactor() matched an open parenthesis, will parse expression now`)

      const parsedExpression: Expr = this.parseExpression();
      this.log("parseFacor() done parsing expression, checking for close parenthesis")
      this.consume(
        TokenType.CLOSE_PARENTHESIS,
        "Failed to parse a factor, expected ) following (",
      );
      return parsedExpression;
    }

    throw new Error(
      "Unable to parse factor, expected a number or open parenthesis",
    );
  }

  private peek(): Token {
    return this.tokens[this.currentPosition]!;
  }

  private isAtEnd(): boolean {
    return this.peek().type === TokenType.END_OF_FILE;
  }

  private advanced(): Token {
    if (!this.isAtEnd()) {
      this.currentPosition++;
    }
    return this.previous();
  }

  private previous(): Token {
    return this.tokens[this.currentPosition - 1]!;
  }

  private check(type: TokenType): boolean {
    if (this.isAtEnd()) {
      return type == TokenType.END_OF_FILE;
    }
    return this.peek().type === type;
  }

  private consume(type: TokenType, message: string): Token {
    if (this.check(type)) {
      return this.advanced();
    }
    throw new Error(message);
  }

  private match(types: TokenType[]): boolean {
    for (const type of types) {
      if (this.check(type)) {
        this.advanced();
        return true;
      }
    }
    return false;
  }
}

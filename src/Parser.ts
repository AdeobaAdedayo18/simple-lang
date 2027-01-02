/**
 * cexpression -> expression (("<" | ">" | "=<"|">=") expression)?
 * ccexpression -> "not"? cexpression (("and"|"or")cexpression)
 * E -> T('+'|'-' T)*
 * T -> F('*' | '/' F)*
 * F -> INTEGER | '(' E ')' | identifier | invocation
 * 
 * invocation -> "invoke" identifier "(" params? ")"
 * params -> expression ("," expression)*
 * 
 * program -> statement*
 * 
 * statement -> variableDeclarationStatement | 
 *               expressionStatement | 
 *               variableUpdateStatement |
 *               IfStatement  |
 *               functionDeclarationStatement | 
 *               returnStatement
 * 
 * returnStatement -> "return" cexpression ";"
 * functionDeclaration Statement -> "fun" indentifier "(" args? ")" "{" statements* "}"
 * variableDeclarationStatement -> "let" identifier "=" expression ";" | 
 * expressionStatement          ->     cexpression ';' |
 * variableUpdateStatement      ->      "update" identifier "to" expression ";"
 * ifStatement                  ->       "if" "(" cexpression ")" "{" statement* "}" ";" | elseStatement
 * ifStatement                  ->       "if" "(" cexpression ")" "{" statement* "}" "elif" "(" cexpression ")" "{" statement* "}" ";" | elseStatement
 * elseStatement                ->        "else" "{" statement "}" ";"
 * args -> identifier ("," identifier)*
 * 
 * 
 * 
 * identifier -> [a-z][a-z]*
 * 
 * start symbol = statement
 *  
 * 
 */
import { Expr } from "./Expr";
import { Stmt } from "./Stmt";
import { Token, TokenType } from "./Token";

export class Parser {
  private tokens: Token[];
  private currentPosition: number = 0;
  private enableTracking: boolean = true;
  private previousStmt: Stmt|undefined = undefined
  private conditionLevel:number = 0;
  constructor(tokens: Token[], enableTracking: boolean = true) {
    this.tokens = tokens;
    this.enableTracking = enableTracking;
  }

  private log(stmt: string): void {
    if (this.enableTracking) {
      console.log(stmt);
    }
  }

  parse(): Stmt[] {
    this.log("parse() Top level public parse function called");
    let statements: Stmt[] = [];
    while(!this.isAtEnd()){
      this.previousStmt =  statements.at(-1)
      statements.push(this.parseTopLevelStatement())
    }
    this.log("parse() done parsing expxression, verifying EOF exists");
    this.consume(
      TokenType.END_OF_FILE,
      "Expected EOF to terminate the program",
    );
    return statements;
  }

  parseTopLevelStatement(): Stmt{
    if(this.match([TokenType.FUN])){
      return this.parseFunctionDeclaration()
    }
    return this.parseStatement(this.conditionLevel)
  }

  parseStatement(conditionalLevel?:number): Stmt{

    if(this.match([TokenType.RETURN])){
      return this.parseReturnStatement()
    }else if(this.match([TokenType.LET])){
      return this.parseVarDeclaration()
    }else if(this.match([TokenType.UPDATE])){
      return this.parseUpdateDeclaration()
    }else if (this.match([TokenType.IF])){
      return this.parseIfStatement(conditionalLevel)
    }
    else if (this.match([TokenType.ELSE])){
      return this.parseElseStatement(conditionalLevel)
    }
    else if (this.match([TokenType.ELIF])){
      return this.parseElifStatement(conditionalLevel)
    }
    else{
      return this.parseExpressionStatement()
    }
  }



  private parseFunctionDeclaration():Stmt{
    const name = this.consume(TokenType.IDENTIFIER, "Function needs a name").literal
    this.consume(TokenType.OPEN_PARANTHESIS, "Expected ( in function definition")

    const parameters: string[] = []
    while(!this.check(TokenType.CLOSE_PARENTHESIS)){
      parameters.push(this.consume(TokenType.IDENTIFIER, "Expected identifier").literal)
      while(this.match([TokenType.COMMA])){
        parameters.push(this.consume(TokenType.IDENTIFIER, "Expected identifier").literal)
      }
    }
    this.consume(TokenType.CLOSE_PARENTHESIS, "Expected ) in function definition")

    this.consume(TokenType.OPEN_BRACE,"Expected { ")

    const body: Stmt[] = []
    while(!this.check(TokenType.CLOSE_BRACE) && !this.isAtEnd()){
      body.push(this.parseStatement())
    }
    this.consume(TokenType.CLOSE_BRACE,"Expected } ")
    return {
      type:"FunDeclarationStmt",
      body:body,
      name:name,
      parameters: parameters

    }

  }

  private parseReturnStatement():Stmt{
    const value:Expr = this.parseCCExpression()
    this.consume(TokenType.SEMICOLON, "Expected ; ")
    return {
      type:"ReturnStmt",
      value:value
    }
  }
  private parseIfStatement(conditionalLevel?:number): Stmt{
    this.consume(TokenType.OPEN_PARANTHESIS, "Expected ( after if")
    const condition:Expr = this.parseCCExpression();

    this.consume(TokenType.CLOSE_PARENTHESIS, "Expected ) after if")

    this.consume(TokenType.OPEN_BRACE, "Expected { after )")

    const body: Stmt[]=[]
    while(!this.check(TokenType.CLOSE_BRACE) && !this.isAtEnd()){
      body.push(this.parseStatement(conditionalLevel!+1))
    }

    this.consume(TokenType.CLOSE_BRACE, "Expected } to end an if statement body")

    if(this.peek().type != TokenType.ELSE && this.peek().type != TokenType.ELIF){      
      this.consume(TokenType.SEMICOLON, "Expected else or elif or ; to end an if statement")
      if(this.peek().type === TokenType.ELSE || this.peek().type === TokenType.ELIF){
        throw new Error("You cannot call an else after terminating an if statement with ;")
      }
    }    

    this.previousStmt= {
      type:"IfStmt",
      body: body,
      condition,
            conditionalLevel: conditionalLevel!


    }

    return{
      type:"IfStmt",
      body: body,
      condition,
            conditionalLevel: conditionalLevel!

    }
    
  }


   private parseElifStatement(conditionalLevel?:number): Stmt{
    if(this.previousStmt?.type != "IfStmt" && this.previousStmt?.type != "ElifStmt"){
      throw new Error("An elif can only be used after an if or another elif")
    }
    this.consume(TokenType.OPEN_PARANTHESIS, "Expected ( after elif")
    const condition:Expr = this.parseCCExpression();

    this.consume(TokenType.CLOSE_PARENTHESIS, "Expected ) after elif")

    this.consume(TokenType.OPEN_BRACE, "Expected { after )")

    const body: Stmt[]=[]
    while(!this.check(TokenType.CLOSE_BRACE) && !this.isAtEnd()){
      body.push(this.parseStatement(conditionalLevel!+1))
    }

    this.consume(TokenType.CLOSE_BRACE, "Expected } to end an elif statement body")

    if(this.peek().type != TokenType.ELSE && this.peek().type != TokenType.ELIF){
      this.consume(TokenType.SEMICOLON, "Expected else or elif or ; or to end an elif statement")
      if(this.peek().type === TokenType.ELSE || this.peek().type === TokenType.ELIF){
        throw new Error("You cannot call an else or elif after terminating an elif statement with ;")
      }
    }    
    this.previousStmt= {
      type:"ElifStmt",
      body: body,
      condition,
      conditionalLevel: conditionalLevel!
    }
    return{
      type:"ElifStmt",
      body: body,
      condition,
            conditionalLevel: conditionalLevel!

    }
    
  }

  private parseElseStatement(conditionalLevel?:number): Stmt{
    //Check if the preceding statement was an if
    if(this.previousStmt?.type != "IfStmt" && this.previousStmt?.type != "ElifStmt"){
      throw new Error("An else can only be used after an if")
    }
    
    this.consume(TokenType.OPEN_BRACE, "Expected { after else")

    const body: Stmt[]=[]
    while(!this.check(TokenType.CLOSE_BRACE) && !this.isAtEnd()){
      body.push(this.parseStatement(conditionalLevel!+1))
    }

    this.consume(TokenType.CLOSE_BRACE, "Expected } to end an else statement body")

    this.consume(TokenType.SEMICOLON, "Expected ; to end an else statement")
    
    return{
      type:"ElseStmt",
      body: body,
            conditionalLevel: conditionalLevel!

    }
    
  }

  private parseVarDeclaration():Stmt{
    const name:string = this.consume(TokenType.IDENTIFIER, "Expect a name for a variable declaration").literal
    this.consume(TokenType.EQUAL, "Expected = sign after variable name")
    const initializer:Expr = this.parseExpression();
    this.consume(TokenType.SEMICOLON, "Expected ; following variable declaration")
    return {
      type: "VarDeclaration",
      name,
      initializer
    }
  }
  private parseUpdateDeclaration():Stmt{
    const name:string = this.consume(TokenType.IDENTIFIER, "Expected a name for a variable update").literal
    this.consume(TokenType.TO, "Expected 'to' sign after variable name when using update")
    const value:Expr = this.parseExpression();
    this.consume(TokenType.SEMICOLON, "Expected ; following variable update")
    
    return {
      type: "UpdateVarStmt",
      name,
      value
    }
  }

  private parseExpressionStatement():Stmt{
    const expression:Expr = this.parseCCExpression();
    this.consume(TokenType.SEMICOLON, "Expected ; following expression statment on expression" + JSON.stringify(expression))
    return {
      type:"ExpressionStmt",
      expression
    }
  }

  private parseCExpression(): Expr{
    let workingExpression:Expr = this.parseExpression()

    if(this.match([TokenType.GREATER_THAN, TokenType.GREATER_THAN_EQUAL, TokenType.LESS_THAN, TokenType.LESS_THAN_EQAUL, TokenType.EQUALS, TokenType.NOT_EQUAL])){
      const operator = this.previous()
      const parsedExpression:Expr = this.parseExpression()
      workingExpression = {
        type:"Binary",
        left: workingExpression, operator, right: parsedExpression
      }
    }
    return workingExpression
  }

  private parseCCExpression(): Expr{
    if(this.match([TokenType.NOT])){
      const operator = this.previous()
      const parsedExpression:Expr = this.parseCExpression()
      const workingExpression:Expr = {
        type:"Unary",
        operand: parsedExpression, operator
      }
      return workingExpression
    }

    let workingExpression:Expr = this.parseCExpression()

    if(this.match([TokenType.AND, TokenType.OR])){
      const operator = this.previous()
      const parsedExpression:Expr = this.parseCExpression()
      workingExpression = {
        type:"Binary",
        left: workingExpression, operator, right: parsedExpression
      }
    }
    return workingExpression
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

    if(this.match([TokenType.IDENTIFIER])){
      return {
        type:"Variable",
        name: this.previous().literal
      }
    }

    if(this.match([TokenType.INVOKE])){
      const name:string = this.consume(TokenType.IDENTIFIER, "Expected identifier").literal

      const args:Expr[] = []

      this.consume(TokenType.OPEN_PARANTHESIS, "Expected (")
      while(!this.check(TokenType.CLOSE_PARENTHESIS)){
        args.push(this.parseCCExpression())

        while(this.match([TokenType.COMMA])){
          args.push(this.parseCCExpression())
        }
      }
      this.consume(TokenType.CLOSE_PARENTHESIS, "Expected )")
      
      return{
        type:"FunctionCall",
        arguments: args,
        name:name
      }
    }

    throw new Error(
      "Unable to parse factor, expected a number or open parenthesis on " + this.tokens[this.currentPosition]?.type,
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

export type Instruction =
  | PushInt
  | Add
  | Sub
  | Mul
  | Div
  | StoreLocal
  | LoadLocal
  | LessThan
  | LessThanEqual
  | GreaterThan
  | GreaterThanEqual
  | Equals
  | NotEqual
  | And
  | Or
  | Not
  | JumpIfFalse
  | JumpIfTrue
  | Call
  | Return
  | Jump;

interface PushInt {
  type: "PushInt";
  value: number;
}

interface LoadLocal {
  type: "LoadLocal";
  slot: number;
}
interface StoreLocal {
  type: "StoreLocal";
  slot: number;
}
interface JumpIfFalse {
  type: "JumpIfFalse";
  target: number;
  name: "if"|"elif";
  conditionalLevel:number

}

interface JumpIfTrue {
  type: "JumpIfTrue";
  target: number;
  conditionalLevel:number
}

interface Jump {
  type: "Jump";
  target: number;
}

interface Call {
  type: "Call";
  name: number;
  arity: number;
}

interface Return {
  type: "Return";
}

interface LessThan {
  type: "LessThan";
}
interface LessThanEqual {
  type: "LessThanEqual";
}
interface GreaterThan {
  type: "GreaterThan";
}
interface GreaterThanEqual {
  type: "GreaterThanEqual";
}
interface Equals {
  type: "Equals";
}
interface NotEqual {
  type: "NotEqual";
}
interface And {
  type: "And";
}
interface Or {
  type: "Or";
}
interface Not {
  type: "Not";
}

interface Add {
  type: "Add";
}

interface Sub {
  type: "Sub";
}

interface Mul {
  type: "Mul";
}

interface Div {
  type: "Div";
}

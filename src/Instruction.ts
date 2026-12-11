export type Instruction = PushInt | Add | Sub | Mul | Div | StoreLocal | LoadLocal | LessThan | LessThanEqual | GreaterThan | GreaterThanEqual | JumpIfFalse

interface PushInt{
    type: 'PushInt',
    value: number
}

interface LoadLocal{
    type:"LoadLocal",
    slot:number
}
interface StoreLocal{
    type:"StoreLocal",
    slot:number
}
interface JumpIfFalse{
    type:"JumpIfFalse",
    target:number
}

interface LessThan{
    type:"LessThan"
}
interface LessThanEqual{
    type:"LessThanEqual"
}
interface GreaterThan{
    type:"GreaterThan"
}
interface GreaterThanEqual{
    type:"GreaterThanEqual"
}

interface Add{
    type: "Add"
}

interface Sub{
    type:"Sub"
}

interface Mul{
    type: "Mul"
}

interface Div{
    type:"Div"
}
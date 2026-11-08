export type Instruction = PushInt | Add | Sub | Mul | Div

interface PushInt{
    type: 'PushInt',
    value: number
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
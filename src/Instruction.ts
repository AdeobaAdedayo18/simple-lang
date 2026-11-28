export type Instruction = PushInt | Add | Sub | Mul | Div | StoreLocal | LoadLocal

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
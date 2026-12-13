import { Instruction } from "./Instruction";

export interface FunctionDefinition{
    name:string,
    parameters: string[],
    instructions: Instruction[]
}
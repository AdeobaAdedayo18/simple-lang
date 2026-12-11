import { Instruction } from "./Instruction"


interface CallFrame{
  returnAddress:number,
  locals: number[]

}

export class Machine {
  private stack: number[] = []
  private callStack: CallFrame[] = []

  constructor() {}
   
  run(instructions: Instruction[]): number[] {
    this.stack = []
    this.callStack = []
    let activeLocals:Array<number | null> = []
    let instructionPointer:number = 0

    while(instructionPointer < instructions.length){
      const nextInstructionPointer:number|null = this.execute(instructions[instructionPointer]!, activeLocals, instructionPointer+1, (restoredLocals:Array<number | null>)=>{activeLocals = restoredLocals});
      instructionPointer = nextInstructionPointer ?? instructionPointer+1;
    }

    return this.stack
  }

  private execute(instruction: Instruction, activeLocals:Array<number | null>, nextInstructionPointer:number, restoreLocals: (locals: Array<number | null>)=> void):number|null {
    if (instruction.type === "PushInt") {
      this.stack.push(instruction.value)
    } else if (instruction.type === "Add") {
      const right = this.pop()
      const left = this.pop()
      this.stack.push(left + right)
    } else if (instruction.type === "Sub") {
      const right = this.pop()
      const left = this.pop()
      this.stack.push(left - right)
    } else if (instruction.type === "Mul") {
      const right = this.pop()
      const left = this.pop()
      this.stack.push(left * right)
    } else if (instruction.type === "Div") {
      const right = this.pop()
      const left = this.pop()
      this.stack.push(left / right)
    } else if (instruction.type === "LessThan") {
      const right = this.pop()
      const left = this.pop()
      left < right ? this.stack.push(1):this.stack.push(0)
    }  else if (instruction.type === "LessThanEqual") {
      const right = this.pop()
      const left = this.pop()
      left <= right ? this.stack.push(1):this.stack.push(0)
    } else if (instruction.type === "GreaterThan") {
      const right = this.pop()
      const left = this.pop()
      left > right ? this.stack.push(1):this.stack.push(0)
    } else if (instruction.type === "GreaterThanEqual") {
      const right = this.pop()
      const left = this.pop()
      left >= right ? this.stack.push(1):this.stack.push(0)
    }
    
    else if (instruction.type == "StoreLocal"){
      this.storeLocal(activeLocals, instruction.slot, this.pop())
    }else if(instruction.type ==="LoadLocal"){
      this.stack.push(this.loadLocal(activeLocals, instruction.slot))

    }

    else if(instruction.type ==="JumpIfFalse"){
      const condition = this.pop()
      if(condition === 0){
        return instruction.target
      }
    }

    return null
  }

  private storeLocal(activeLocals: (number | null)[], slot:number, value:number){
    while(activeLocals?.length! <= slot){
      activeLocals?.push(null)
    }

    activeLocals[slot] = value;
  }
  private loadLocal(activeLocals: Array<number | null>, slot:number):number{
    if(slot >= activeLocals?.length! || activeLocals![slot]==null){
      throw new Error("Undefined local slot "+slot)
    }

    return activeLocals![slot]!
  }

  private pop(): number {
    if (this.stack.length === 0) {
      throw new Error("Stack underflow")
    }
    return this.stack.pop()!
  }
}

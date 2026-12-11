import { Instruction } from "./Instruction"


interface CallFrame{
  returnAddress:number,
  locals: number[]

}

export class Machine {
  private stack: number[] = []

  constructor() {}
   
  run(instructions: Instruction[]): number[] {
    let activeLocals:number[] = []
    for(const instruction of instructions) {
      this.execute(instruction, activeLocals)
    }
    return this.stack
  }

  private execute(instruction: Instruction, activeLocals:number[]) {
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
  }

  private storeLocal(activeLocals: (number | null)[], slot:number, value:number){
    while(activeLocals?.length! <= slot){
      activeLocals?.push(null)
    }

    activeLocals[slot] = value;
  }
  private loadLocal(activeLocals: number[] | null, slot:number):number{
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

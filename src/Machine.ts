import { Instruction } from "./Instruction"

export class Machine {
  private stack: number[] = []

  constructor() {}
   
  run(instructions: Instruction[]): number[] {
    for(const instruction of instructions) {
      this.execute(instruction)
    }
    return this.stack
  }

  private execute(instruction: Instruction) {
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
    }
  }

  private pop(): number {
    if (this.stack.length === 0) {
      throw new Error("Stack underflow")
    }
    return this.stack.pop()!
  }
}

export class ApiHiba extends Error {
  statusz: number
  uzenet: string
  constructor(statusz: number, uzenet: string) {
    super(uzenet)
    this.statusz = statusz
    this.uzenet = uzenet
  }
}

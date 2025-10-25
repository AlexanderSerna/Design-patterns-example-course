/**
 * ! Patrón Builder:
 * Es un patrón de diseño creacional que nos permite construir objetos complejos
 * paso a paso.
 *
 * El patrón nos permite producir distintos tipos y representaciones
 * de un objeto empleando el mismo código de construcción.
 *
 * * Es útil cuando necesitamos construir un objeto complejo con muchas partes
 * * y queremos que el proceso de construcción sea independiente de las partes
 * * que lo componen.
 *
 * https://refactoring.guru/es/design-patterns/builder
 */

import { COLORS } from "../helpers/colors.ts";


class Computer {
    public ram:string = "Ram - No defined"
    public gpu?: string;
    public storage:string = "Storage - No defined"
    public cpu: string = "Cpu - No defined"
    

    displayConfiguration() {
        console.log(`
            CPU:  ${this.cpu}
            RAM : ${this.ram}
            STORAGE: ${this.storage}
            GPU: ${this.gpu ?? "SIN GPU"}
            `)
    }
}


class ComputerBuilder {

    private computer: Computer;

    constructor(){
        this.computer = new Computer();
    }

    setCPU(cpu:string): ComputerBuilder {
        this.computer.cpu = cpu;
        return this;
    }
    setRAM(ram:string): ComputerBuilder {
        this.computer.ram = ram;
        return this;
    }
    setStorage(storage:string): ComputerBuilder {
        this.computer.storage = storage;
        return this;
    }
    setGPU(gpu:string): ComputerBuilder {
        this.computer.gpu = gpu;
        return this;
    }

    build(){
        return this.computer;
    }
}


const main = () => {
    const basic_computer = new ComputerBuilder()
        .setCPU("Intel Core 2 duo")
        .setRAM("12GB")
        .setStorage("128GB").build()

    console.log(`%cBasic computer :`,COLORS.green);
    basic_computer.displayConfiguration()

    const gamer_computer = new ComputerBuilder()
        .setCPU("AMD RAZEN 5 DUO")
        .setGPU("256GB")
        .setRAM("128GB")
        .setStorage("1TB").build()
    console.log(`%cGamer Computer :`,COLORS.orange);
    gamer_computer.displayConfiguration()
}

main()
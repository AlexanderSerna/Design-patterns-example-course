/**
 * ! Singleton:
 * Es un patrón de diseño creacional que garantiza que una clase
 * tenga una única instancia y proporciona un punto de acceso global a ella.
 *
 * * Es útil cuando necesitas controlar el acceso a una única instancia
 * * de una clase, como por ejemplo, en un objeto de base de datos o en un
 * * objeto de configuración.
 *
 * https://refactoring.guru/es/design-patterns/singleton
 */

import { COLORS } from "../helpers/colors.ts";

class DragonBall {
    private static instance: DragonBall;
    private ballsCollected: number;

    private constructor() {
        this.ballsCollected = 0;
    }

    public static getInstance(): DragonBall {
        if(!DragonBall.instance) {
            DragonBall.instance = new DragonBall();
            console.log("%c Las esferas  del Dragon  han sido creadas !",COLORS.green);
        }
        return DragonBall.instance;
    }

    collectBall(): void {
        if( this.ballsCollected < 7) {
            this.ballsCollected++;
            console.log(`Esferas Recolectadas. Total de esferas : ${ this.ballsCollected }`);
            return;
        }

        console.log(`Ya se han recolectado las 7 esferas del dragon`);
    }

    summonShenLong(): void {
        if(this.ballsCollected == 7){
            console.log("ShenLong ha sido invocado, Pide tu deseo !");
            this.ballsCollected = 0;
            return;
        }
        console.log(`Aun faltan ${7 - this.ballsCollected } esferas del dragon para invocar a Shen Long`);
    }
}


function main() {
    const goku = DragonBall.getInstance();
    goku.collectBall();
    goku.collectBall();
    goku.collectBall();

    goku.summonShenLong();

    const vegeta = DragonBall.getInstance();
     vegeta.collectBall()
     vegeta.collectBall()
     vegeta.collectBall()
     vegeta.collectBall()

     goku.summonShenLong();
     vegeta.summonShenLong();
}

main();
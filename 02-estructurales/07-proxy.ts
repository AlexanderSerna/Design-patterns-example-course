/**
 * ! Patrón Proxy
 * Este patrón se utiliza para controlar el acceso a un objeto, es decir,
 * se crea un objeto que actúa como intermediario entre el cliente y el objeto real.
 *
 * * Es útil cuando necesitamos controlar el acceso a un objeto,
 * * por ejemplo, para verificar si el cliente tiene permiso
 * * para acceder a ciertos métodos o propiedades.
 *
 * https://refactoring.guru/es/design-patterns/proxy
 *
 */

import { COLORS } from "../helpers/colors.ts";

class Player {
    constructor(
        public name:string,public level: number
    ){}
}
interface Room {
    enter(player:Player):void;

}


class SecretRoom implements Room {

    enter(player: Player): void {
        console.log(`%c Bienvenido a la sala secreta ${player.name}`, COLORS.blue);
        console.log('Un gran enemigo te espera');
    }
}

// class proxy 
class MagicPortal implements Room {
    constructor(private secretRoom:Room) {}
    enter(player: Player): void {
    if(player.level > 10) {
        this.secretRoom.enter(player);
        return;
    }
    console.log(`Lo siento mucho ${player.name} , Tu nivel ${player.level} es muy bajo, necesitas nivel 10`);
    }
}


function main() {
 const portal = new MagicPortal(new SecretRoom())
 const player1 = new Player('Aventurero A',2);
 const player2 = new Player('Aventurero B', 13);

 console.log(`El jugador ${player1.name} intenta entrar al portal`);
 portal.enter(player1);
 
 console.log(`El jugador ${player2.name} intenta entrar al portal`);
 portal.enter(player2);

}


main();
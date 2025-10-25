/**
 * ! Factory Function
 * Es un patrón de diseño que nos permite crear objetos o funciones de manera dinámica que serán
 * usados posteriormente en el código.
 *
 * * Es útil cuando necesitamos crear objetos o funciones de manera dinámica,
 * * es decir, en tiempo de ejecución y no en tiempo de compilación.
 *
 */

import { COLORS } from "../helpers/colors.ts";

type Language = 'es' | 'en' | 'fr';

function createGreeter(lang: Language) {
    return function (name:string) {
        const message = {
            es: `Hola , %c${name}`,
            en: `Hello , %c${name}`,
            fr: `Bonjour , %c${name}`
        }
        return console.log(message[lang],COLORS.green);
    }
}



function main (){
   const spanish = createGreeter('es');
   spanish('Alexander');

   const english = createGreeter('en');
   english('Alexander');

   const french = createGreeter('fr');
   french('Alexander');
}

main();

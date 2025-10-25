/**
 * ! Factory Method:
 * El patrón Factory Method permite crear objetos sin especificar
 * la clase exacta del objeto que se creará.
 *
 * En lugar de eso, delegamos la creación de objetos a subclases o métodos
 * que encapsulan esta lógica.
 *
 * * Es útil cuando una clase no puede anticipar la clase
 * * de objetos que debe crear.
 *
 * https://refactoring.guru/es/design-patterns/factory-method
 *
 */

import { COLORS } from "../helpers/colors.ts";

interface Hamburger {
    prepare(): void
}

class ChickenHamburger implements Hamburger {
    prepare(): void {
      console.log(`Preparando hamburguesa de %cpollo `,COLORS.blue);
    }
}

class BeefHambuger implements Hamburger {
    prepare(): void {
      console.log(`Preparando hamburguesa de %cRes`,COLORS.cyan);
    }
}
class BeanHambuger implements Hamburger {
    prepare(): void {
      console.log(`Preparando hamburguesa de %cFrijol`,COLORS.yellow);
    }
}

abstract class Restaurant {
    protected abstract createHambuger(): Hamburger;

    orderHamburger(): void {
        const hamburger = this.createHambuger()
        hamburger.prepare();
    }
}


class ChickenRestaurant extends Restaurant {
  override createHambuger(): Hamburger {
    return new ChickenHamburger()
  }
}

class BeefRestaurant extends Restaurant {
  override createHambuger(): Hamburger {
    return new BeefHambuger()
  }

}

class BeanRestaurant  extends Restaurant {
    override createHambuger(): Hamburger {
      return new BeanHambuger()
    }
}

const main = () => {

    let restaurant: Restaurant;

    const promp = prompt("What type of buger do you want ? (beef,chicken,bean)");
    switch(promp){
        case 'beef':
            restaurant = new BeefRestaurant();
        break;
        case 'chicken':
            restaurant =  new ChickenRestaurant();
        break;
        case 'bean':
            restaurant = new BeanRestaurant();
        break;

        default:
            throw new Error("Option not valid");
    }

    restaurant.orderHamburger();
}

main();



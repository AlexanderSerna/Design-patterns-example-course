/**
 * ! Patrón Flyweight
 * Es un patrón de diseño estructural que nos permite usar objetos compartidos
 * para soportar eficientemente grandes cantidades de objetos.
 *
 * * Es útil cuando necesitamos una gran cantidad de objetos y queremos reducir
 * * la cantidad de memoria que utilizan.
 *
 * https://refactoring.guru/es/design-patterns/flyweight
 */

import { COLORS } from "../helpers/colors.ts";

interface ILocation {
    display(coordinates: {x: number, y: number}): void;
}


class LocationIcon implements ILocation {
    private type: string;
    private iconImage: string;

    constructor(type:string,iconImage:string) {
        this.type = type;
        this.iconImage = iconImage;
    }

    display(coordinates: { x: number; y: number; }): void {
      console.log(`
        coordenadas : ${ this.type } en \n
        ${coordinates.x} , ${coordinates.y} con icono \n
        %c[${this.iconImage}]
        `, COLORS.green);
    }
}

// factory flyweight 
class LocationFactoryFlyWeight {
    private icons: Record<string,LocationIcon> = {};
    getLocationIcon(type:string): LocationIcon {
        if(!this.icons[type]){
            console.log('creando instancia');
            const iconImage = `image_of_${type.toLowerCase()}.png`;
            this.icons[type] = new LocationIcon(type,iconImage);
        }
        return this.icons[type];
    }
}

class MapLocation {
    private coordinates: {x:number,y:number};
    private icon: LocationIcon;

    constructor(x:number,y:number,icon: LocationIcon) {
        this.coordinates = { x, y};
        this.icon = icon
    }

    display() {
        this.icon.display(this.coordinates)
    }
}

function main() {
    const factory = new LocationFactoryFlyWeight();

    const locations = [
        new MapLocation(10,20,factory.getLocationIcon('hospital')),
        new MapLocation(10,20,factory.getLocationIcon('hospital')),
        new MapLocation(10,20,factory.getLocationIcon('hospital')),
        new MapLocation(10,20,factory.getLocationIcon('parque')),
        new MapLocation(10,20,factory.getLocationIcon('parque')),
        new MapLocation(10,20,factory.getLocationIcon('parque')),
        new MapLocation(10,20,factory.getLocationIcon('escuela'))
    ];

    locations.forEach(location => location.display())

}

main();


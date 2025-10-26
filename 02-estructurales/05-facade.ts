import { COLORS } from "../helpers/colors.ts";

/**
 * ! Patrón Facade
 * Este patrón proporciona una interfaz unificada para un conjunto de interfaces
 * en un subsistema.
 *
 * Facade define una interfaz de nivel más alto que hace que el subsistema
 * sea más fácil de usar.
 *
 * * Es útil cuando un subsistema es complejo o difícil de entender para
 * * proporcionar una interfaz simplificada para el cliente.
 *
 * https://refactoring.guru/es/design-patterns/facade
 */
class Projector {
    on(){
        console.log('Proyector encendido');
    }

    turnOff(){
        console.log('Proyector apagado');
    }
}


class SoundSystem {
    on(){
        console.log('sistema de sonido apagado');
    }

    off(){
        console.log('Sistema de sonido apagado')
    }
}

class VideoPlayer {
    on(){
        console.log('Video Player Apagado');
    }

    play(movie:string) {
        console.log(`Reproduciendo %c ${movie}`,COLORS.green);
    }

    stop() {
        console.log('Pelicula Detenida');
    }

    off() {
        console.log('video Player apagado')
    }
}


class PopcornMaker {
    popingPopcorn() {
        console.log('Haciendo palomitas');
    }

    turnOffPopingPopcorn(){
       console.log('Apagando maquina de palomitas');
    }
}


interface HomeTheaterFacadeOptions {
     projector: Projector;
     soundSystem: SoundSystem;
     videoPlayer: VideoPlayer;
     popcornMaker: PopcornMaker;
}
class HomeTheaterFacade {
    private projector: Projector;
    private soundSystem: SoundSystem;
    private videoPlayer: VideoPlayer;
    private popcornMaker: PopcornMaker;

    constructor({
        popcornMaker,
        projector,
        videoPlayer,
        soundSystem
    }: HomeTheaterFacadeOptions) {
        this.projector = projector;
        this.popcornMaker = popcornMaker;
        this.videoPlayer = videoPlayer;
        this.soundSystem = soundSystem;
    }

    wathMovie(movie:string): void {
        console.log('%cPreparando para ver la pelicula',COLORS.green);
        this.projector.on();
        this.soundSystem.on();
        this.popcornMaker.popingPopcorn();
        this.videoPlayer.on();
        this.videoPlayer.play(movie);

        console.log('%c Disfrute la pelicula',COLORS.purple);
    }

    endWatchingMovie(): void {
        console.log('%c Preparando para detener la pelicula',COLORS.blue);
        this.projector.turnOff();
        this.soundSystem.off();
        this.popcornMaker.turnOffPopingPopcorn();
        this.videoPlayer.stop();
        this.videoPlayer.off();

        console.log('%c Sistema apagado',COLORS.red);
    }

}


function main(){
    const homeTheater = new HomeTheaterFacade(
        {
            projector: new Projector(),
            videoPlayer: new VideoPlayer(),
            soundSystem: new SoundSystem(),
            popcornMaker: new PopcornMaker()
        }
    )

    homeTheater.wathMovie('Los simpsoms y harry potter secuela');

    homeTheater.endWatchingMovie();
}

main();
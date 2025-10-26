/**
 * ! Patrón decorador
 * Es un patrón de diseño estructural que permite añadir
 * funcionalidades a objetos, colocando estos objetos dentro de
 * objetos encapsuladores especiales que contienen estas funcionalidades.
 *
 * No confundirlo con los decoradores de TypeScript que son anotaciones.
 *
 * * Es útil cuando necesitas añadir funcionalidades a objetos
 *  * de manera dinámica y flexible.
 *
 * https://refactoring.guru/es/design-patterns/decorator
 */

interface Notification {
    send(msg: string): void;
}

class BasicNotification implements Notification {
    send(msg: string): void {
      console.log(`Send basic notification:  ${msg}`)
    }
}

// class decorator
abstract class NotificationDecorator implements Notification {
    protected notification: Notification;

    constructor(notification:Notification){
        this.notification = notification;
    }

    send(msg: string): void {
        this.notification.send(msg);
    }
}


// create diff decorator

class EmailDecorator extends NotificationDecorator {
    
    private sendEmail(msg:string) {
        console.log(`Enviando notificacion por email : ${msg} `);
    }
    override send(msg: string): void {
      super.send(msg);
      this.sendEmail(msg);
    }
}
class SMSDecorator extends NotificationDecorator {
    
    private sendSMS(msg:string) {
        console.log(`Enviando notificacion por SMS : ${msg} `);
    }
    override send(msg: string): void {
      super.send(msg);
      this.sendSMS(msg);
    }
}


function main() {
    let notification: Notification = new BasicNotification();
    notification = new EmailDecorator(notification);
    notification = new SMSDecorator(notification);
    notification.send('Alerta de sistema');
}

main(); 


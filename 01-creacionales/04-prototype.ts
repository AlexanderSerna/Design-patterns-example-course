/**
 * ! Patrón Prototype:

 * Es un patrón de diseño creacional que nos permite copiar objetos existentes sin hacer
 * que el código dependa de sus clases.
 * 
 * * Es útil cuando queremos duplicar el contenido, 
 * * el título y el autor de un documento, por ejemplo o cualquier objeto complejo.
 * 
 * https://refactoring.guru/es/design-patterns/prototype
 */


class Document {
    title:string;
    private content:string;
    author:string

    constructor(title:string,content:string,author:string){
        this.title = title;
        this.content = content;
        this.author = author;
    }
    clone():Document {
        return new Document(this.title,this.content,this.author);
    }

    displayInfo():void {
        console.log(`
            TITLE : ${this.title} \n
            CONTENT: ${this.content} \n
            AUTHOR : ${this.author}
            `)
    }
}

function main(){
    const document1 = new Document("La casa sola","historia de una casa sola","alexander");
    document1.displayInfo();

    const document_clone:Document = document1.clone();
    document_clone.author = "Andres Arango";
    document_clone.displayInfo();

}

main()
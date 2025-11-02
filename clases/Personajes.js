import Casas from './Casas.js';
import Armas from './Armas.js';

class Personajes{

    #nombre;
    #age;
    #estado;
    #casa;
    #arma;

    /**
     * Constructor de la Clase Personajes
     * 
     * @param nombre --> Nombre del Personaje
     * @param age --> Edad del Personaje
     * @param estado --> Saber si esta vivo o muerto el Personaje
     * @param casa --> Casa a la que pertenece el Personaje
     * @param arma --> Arma del Personaje
     * 
     */

    constructor(nombre, age, casa){
        this.#nombre=nombre;
        this.#age=age;
        this.#estado=false;
        this.#casa=null;
        this.#arma=null;
        this.insertarCasa(casa);
    }


/*-------------------------------------------------------------------------------*/


    /**
     * Función frase del personaje
     * 
     * Muestra una descripción del personaje
     * 
     */

    frase(){
        console.log("Soy "+this.#nombre+" de la casa "+this.#casa.getNombre());
    }

    /**
     * Función muerte del personaje
     * 
     * Muestra que el personaje ha muerto
     * 
     */

    muerte(){
        if(this.#estado){
            this.#estado=false;
            console.log(this.#nombre+" ha muerto");
        }else{
            console.log("Error porque ya esta muerto");
        }
    }

    /**
     * Función insertarCasa del personaje
     * 
     * @param casa --> Objeto de Casas, si esta bien se le asigna y si no se le asigna null
     * 
     */

    insertarCasa(casa){
        if(this.#casa!=null){
            console.log("El Miembro Ya Tiene Casa Asignada");
        }else{
            if(casa instanceof Casas){
                this.#casa=casa;
                casa.insertarMiembro(this);
                console.log(this.#nombre+" ha sido añadido a la "+this.#casa.getNombre());
            }else{
                this.#casa=null;
                console.log("Casa Introducida Inválida");
            }
        }
    }

    /**
     * Función insertarArma del personaje
     * 
     * @param arma --> Objeto de Armas, si esta bien se le asigna y si no se le asigna null
     * 
     */

    insertarArma(arma){
        if(this.#arma!=null){
            console.log("El Miembro Ya Tiene Arma Asignada") 
        }else{
            if(arma instanceof Armas){
                this.#arma=arma;
                console.log(this.#nombre+" ha equipado el arma "+this.#arma.getNombre());
            }else{
                this.#arma=null;
                console.log("Arma Introducida Inválida");
            }
        }
    }


/*-------------------------------------------------------------------------------*/


    /**
     * Getters y Setters
     * 
     * Getters:
     * 
     * @return variable --> Para coger el valor
     * 
     * Setters:
     * 
     * @param variable --> Para darle un nuevo valor
     * 
     */

    getNombre(){
        return this.#nombre;
    }

    setNombre(nombre){
        this.#nombre=nombre;
    }

    getAge(){
        return this.#age;
    }

    setAge(age){
        this.#age=age;
    }

    getCasa(){
        return this.#casa;
    }

    setCasa(casa){
        this.#casa=casa;
    }

    getArma(){
        return this.#arma;
    }

    setArma(arma){
        this.#arma=arma;
    }

}

export default Personajes;
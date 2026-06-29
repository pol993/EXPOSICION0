/*
 PROBLEMA ORIGINAL - CODIGO ESPAGUETI

 Este archivo representa una solución inicial donde varias responsabilidades
 están mezcladas en una sola clase:
 - Acceso a datos
 - Validación de usuario
 - Lógica del negocio
 - Respuesta del proceso

 Esto genera alto acoplamiento y dificulta mantenimiento y pruebas.
*/

import mysql from "mysql2";

class Login {

    async iniciarSesion(correo: string, password: string){

        const conexion = mysql.createConnection({
            host:"localhost",
            user:"root",
            password:"",
            database:"sistema"
        });

        const usuario = await conexion
        .promise()
        .query(
        `SELECT * FROM usuarios 
        WHERE correo='${correo}'`
        );

        if(usuario[0].length === 0){
            return "Usuario no existe";
        }

        if(usuario[0][0].password !== password){
            return "Contraseña incorrecta";
        }

        console.log("Bienvenido " + usuario[0][0].nombre);

        return usuario[0][0];
    }

}

const login = new Login();

login.iniciarSesion(
    "test@gmail.com",
    "12345"
);

import { Routes } from '@angular/router';
import { InicioS } from './Auth/inicio-s/inicio-s';
import { Registro } from './Auth/registro/registro';
import { Contacto } from './paginas/contacto/contacto';
import { Ofertas } from './paginas/ofertas/ofertas';
import { Productos } from './paginas/productos/productos';
import { Favoritos } from './compartidos/favoritos/favoritos';
import { Inicio } from './paginas/inicio/inicio';
import { Carrito } from './compartidos/carrito/carrito';

// Definición de rutas de la aplicación. Cada ruta carga un componente diferente.
export const routes: Routes = [
    { path: "", redirectTo: "Inicio", pathMatch: "full" },
    { path: "InicioS", component: InicioS },
    { path: "registro", component: Registro },
    { path: "contactos", component: Contacto },
    { path: "ofertas", component: Ofertas },
    { path: "productos", component: Productos },
    { path: "carrito", component: Carrito },
    { path: "favoritos", component: Favoritos },
    { path: "Inicio", component: Inicio },
    // Ruta comodín para redirigir cualquier URL no definida a Inicio.
    { path: '**', redirectTo: 'Inicio' }
];

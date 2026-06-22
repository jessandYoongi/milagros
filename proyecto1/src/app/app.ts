import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './compartidos/menu/menu';
import { PieDePagina } from './compartidos/pie-de-pagina/pie-de-pagina';

// Componente raíz de la aplicación. Aquí se carga el menú, el contenido de la ruta y
// el pie de página. Angular arranca desde main.ts usando este componente.
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu, PieDePagina],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Título de la aplicación, se usa como señal reactiva si se necesitara.
  protected readonly title = signal('proyecto1');
}

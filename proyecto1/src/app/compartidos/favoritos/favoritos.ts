import { Component, OnInit } from '@angular/core';
import { Producto } from '../../models/producto';
import { FavoritosServices } from '../../services/favoritos-services';
import { Carritoservice } from '../../services/carritoservice';


@Component({
  selector: 'app-favoritos',
  imports: [],
  templateUrl: './favoritos.html',
  styleUrl: './favoritos.css',
})
export class Favoritos implements OnInit {
  favoritos: Producto[] = [];
   constructor(private favoritosServicio: FavoritosServices, 
    private carritoservice: Carritoservice) {
     
   }
   ngOnInit() {
     this.favoritos = this.favoritosServicio.obtenerFavoritos();
   }
   
  eliminarFavorito(id:number) {
   this.favoritosServicio.eliminarFavorito(id);
    this.favoritos = this.favoritosServicio.obtenerFavoritos();
  }

  agregarCarrito(p:Producto){
    this.carritoservice.agregarCarrito(p);
  }
}

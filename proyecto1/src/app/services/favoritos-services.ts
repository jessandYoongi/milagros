import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';

// Servicio compartido para manejar los productos marcados como favoritos.
@Injectable({
  providedIn: 'root',
})
export class FavoritosServices {
  favoritos: Producto[] = [];

  // Agrega un producto a favoritos solo si no está ya en la lista.
  agregarFavorito(p: Producto) {
    if (!this.favoritos.some(item => item.id === p.id)) {
      this.favoritos.push(p);
    }
  }

  // Devuelve la lista actual de favoritos.
  obtenerFavoritos() {
    return this.favoritos;
  }

  // Elimina un favorito por su id.
  eliminarFavorito(id: number) {
    this.favoritos = this.favoritos.filter(item => item.id !== id);
  }
}

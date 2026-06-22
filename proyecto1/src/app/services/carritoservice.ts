import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';

// Servicio compartido que mantiene el estado del carrito durante la sesión.
@Injectable({
  providedIn: 'root',
})
export class Carritoservice {
  // El arreglo contiene los productos que el usuario agrega al carrito.
  CarritoArray: Producto[] = [];

  // Permite agregar un producto al carrito.
  agregarCarrito(p: Producto) {
    this.CarritoArray.push(p);
  }

  // Devuelve el contenido actual del carrito.
  obtenerCarrito() {
    return this.CarritoArray;
  }

  // Aumenta la cantidad de un producto en el carrito.
  aumentar(id: number) {
    const product = this.CarritoArray.find(p => p.id === id);
    if (product) {
      product.cant++;
    }
  }

  // Disminuye la cantidad del producto siempre que sea mayor a 0.
  disminuir(id: number) {
    const product = this.CarritoArray.find(p => p.id === id);
    if (product && product.cant > 0) {
      product.cant--;
    }
  }

  // Elimina el producto seleccionado del carrito.
  eliminar(id: number) {
    this.CarritoArray = this.CarritoArray.filter(p => p.id !== id);
  }
}


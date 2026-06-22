import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Carritoservice } from '../../services/carritoservice';
import { Producto } from '../../models/producto';
import { RouterLink } from '@angular/router';

// Componente de la página de carrito. Muestra los productos agregados y permite
// modificar cantidades, eliminar elementos y calcular el total.
@Component({
  selector: 'app-carrito',
  imports: [RouterLink, CommonModule],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito implements OnInit {
  carritoProductos: Producto[] = [];
  carrito: any;
  fechaActual: Date = new Date();

  constructor(private carritoservice: Carritoservice) {}

  // Carga el carrito desde el servicio cuando el componente inicia.
  ngOnInit() {
    this.carrito = this.carritoservice.obtenerCarrito();
  }

  // Aumenta la cantidad de un producto en el carrito.
  aumentar(id: number) {
    this.carritoservice.aumentar(id);
  }

  // Disminuye la cantidad de un producto en el carrito.
  disminuir(id: number) {
    this.carritoservice.disminuir(id);
  }

  // Elimina el producto seleccionado del carrito.
  eliminar(id: number) {
    this.carritoservice.eliminar(id);
    this.carrito = this.carritoservice.obtenerCarrito();
  }

  // Calcula el total del carrito sumando precio * cantidad.
  calcularTotal(): number {
    if (!this.carrito || this.carrito.length === 0) {
      return 0;
    }
    return this.carrito.reduce((total: number, producto: any) => {
      return total + producto.precio * producto.cant;
    }, 0);
  }

  // Permite imprimir la página del carrito desde el navegador.
  Imprimir() {
    window.print();
  }
}

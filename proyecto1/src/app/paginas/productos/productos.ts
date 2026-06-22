import { Component } from '@angular/core';
import { Producto } from '../../models/producto';
import { Carritoservice } from '../../services/carritoservice';
import { FavoritosServices } from '../../services/favoritos-services';

// Componente de la página de productos. Muestra todos los productos disponibles
// y permite agregarlos al carrito o a favoritos.
@Component({
  selector: 'app-productos',
  imports: [],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  constructor(
    private carritoservice: Carritoservice,
    private favoritosServices: FavoritosServices
  ) {}

  // Lista de productos en memoria. Cada objeto es del tipo Producto.
  Productos: Producto[] = [
{
  id: 1,
  nombre: "rompecabezas dispensador para gatos",
  descripcion: "dispensador de comida con caminos para que el gato consiga su comida.",
  precio: 200,
  imagen: "acces/rompecabezas dispensador para gatos.jpg",
  categoria: "Hogar",
  stock: 50,
  cant:1,
  disponibilidad: true
},
{
  id: 2,
  nombre: "molde para snack para gatos",
  descripcion: "molde para snack caseros con forma de mariposa",
  precio: 150,
  imagen: "acces/molde de snack para gatos.jpg",
  categoria: "Hogar",
  stock: 100,
cant:1,
  disponibilidad: true
},
{
  id:3,
  nombre:"juguete con plumas para gatos",
  descripcion:"juguete con plumas para gatos, ideal para estimular su instinto de caza",
  precio: 100,
  imagen:"acces/juguete con plumas para gatos.jpg",
  categoria:"Juguetes",
  stock:200,
cant:1,
  disponibilidad:true
},
{
  id:4,
  nombre:"comida humeda para gatos",
  descripcion:"comida humeda para gatos con sabor a pollo, ideal para gatos con problemas dentales",
  precio:90,
  imagen:"acces/comida humeda para gatos.png",
  categoria:"Alimentacion",
  stock:150, 
cant:1,
  disponibilidad:true
},
{
  id:5,
  nombre:"alfombra texturizada para comida",
  descripcion:"alfombra texturizada para comida, ideal para evitar que los gatos coman demasiado rápido",
  precio:249,
  imagen:"acces/alfombra texturizada para comida.jpg",
  categoria:"Hogar",
  stock:75,
cant:1,
  disponibilidad:true
},
{
  id:6,
  nombre:"filete de salmon para gatos",
  descripcion:"filete de salmon para gatos, ideal para gatos con problemas digestivos",
  precio:299,
  imagen:"acces/9509-scaled.png",
  categoria:"Alimentacion",
  stock:100,
  cant:1,
  disponibilidad:true
},
{
  id:7,
  nombre:"juguete pequeño para gatos",
  descripcion:"juguete pequeño para gatos,ideal para gatos pequeños o para gatos que prefieren juguetes más pequeños",
  precio:70,
  imagen:"acces/juguete pequeño.png",
  categoria:"Juguetes",
  stock:300,
cant:1,
  disponibilidad:true
},
{
  id:8,
  nombre:"arnes para gatos con correa",
  descripcion:"arnes con correa para gatos, adaptable a diferentes tallas, Chaleco Suave Ajustable Antifuga con Cinturón de Pecho, Chaqueta Transpirable Reflectante de Fácil Control",
  precio:99,
  imagen:"acces/arnes con correa para gatos.png",
  categoria:"Hogar",
  stock:50,
  cant:1,
  disponibilidad:true
},
{
  id:9,
  nombre:"cama para gatos tematica noche",
  descripcion:"cama para gatos,Torre rosa para gatos, Estable con poste rascador, Hamaca y condominio, Jardín de juegos de ensueño suave y acogedor para gatitos",
  precio:399,
  imagen:"acces/cama de gatos tematica noche.png",
  categoria:"Hogar",
  stock:25,
  cant:1,
  disponibilidad:true
},
{
  id:10,
  nombre:"afeitadora de pelo para gatos mini",
  descripcion:"afeitadora eléctrica para aseo de mascotas, recargable por USB con luz LED, cortaúñas para patas de perro de bajo ruido, cortapelos multifuncional para mascotas adecuado para patas, ojos, orejas, cara y glúteos",
  precio:249,
  imagen:"acces/afeitadora mini para animales.png",
  categoria:"Hogar",
  stock:50,
cant:1,
  disponibilidad:true
},
{
  id:11,
  nombre:"caminadora para gatos 360°",
  descripcion:"caminadora para gatos 360°, con diseño de rueda de hámster, ideal para mantener a tu gato activo y saludable",
  precio:499,
  imagen:"acces/caminadora para gatos.png",
  categoria:"Juguetes",
  stock:20,
cant:1,
  disponibilidad:false
},
{
  id:12,
  nombre:"juguete rascador con forma de zanahoria",
  descripcion:"juguete rascador con forma de zanahoria, ideal para mantener las uñas de tu gato afiladas y saludables",
  precio:199,
  imagen:"acces/juguete con forma de zanahoria.png",
  categoria:"Juguetes",
  stock:100,
cant:1,
  disponibilidad:true
},
{
  id:13,
  nombre:"cama estilo almuadon para gatos",
  descripcion:"cama estilo almuadon para gatos, ideal para gatos que les gusta dormir en lugares suaves y acogedores",
  precio:149,
  imagen:"acces/cama para gatos cojin.png",
  categoria:"Hogar",
  stock:50,
cant:1,
  disponibilidad:true
}
  ]
  agregarCarrito(p: Producto) {
   this.carritoservice.agregarCarrito(p);
  }
  agregarFavorito(p: Producto) {
    this.favoritosServices.agregarFavorito(p);
  }
}
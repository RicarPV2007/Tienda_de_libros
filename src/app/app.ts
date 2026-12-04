import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LibroService } from './Libro.service';
import { LibroInterface } from './LibroArchive';
import { LibroCards } from './cards/cards';
import { CarritoService } from './carrito.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, LibroCards],
  templateUrl: './app.html',
})
export class AppComponent implements OnInit {
  private libroService = inject(LibroService);
  private carritoService = inject(CarritoService);
  libros: LibroInterface[] = [];
  boolean_carrito = false;
  mostrarWishlist: boolean = false;


 ngOnInit(): void {
    this.libros = this.libroService.getLibros();
  }

  manejarAgregarAlCarrito(libro: LibroInterface): void {
    this.carritoService.agregarLibro(libro);
  }

  quitarDelCarrito(libroId: number): void {
    this.carritoService.quitarLibro(libroId);
  }

  limpiarCarrito(): void {
    this.carritoService.limpiarCarrito();
  }

  abrirCarrito(): void {
    this.boolean_carrito = !this.boolean_carrito;
  }

  get itemsCarrito() {
    return this.carritoService.getItems();
  }

  get cantidadCarrito(): number {
    return this.carritoService.getCantidadTotal();
  }

  get totalCarrito(): number {
    return this.carritoService.getTotal();
  }

  get librosFavoritos(): LibroInterface[] {
  return this.libros.filter(libro => libro.wishlist);
  }

  get cantidadFavoritos(): number {
  return this.librosFavoritos.length;
  }

  get librosDestacados(): LibroInterface[] {
  return this.libros.filter(libro => libro.section === 1);
  }

  get librosNuevoIngreso(): LibroInterface[] {
  return this.libros.filter(libro => libro.section === 2);
  }

  get librosRecomendados(): LibroInterface[] {
  return this.libros.filter(libro => libro.section === 3);
  }

  get librosWishlist(): LibroInterface[] {
  return this.libros.filter(libro => libro.wishlist);
  }

  abrirWishlist(): void {
  this.mostrarWishlist = !this.mostrarWishlist;
  }

  quitarDeWishlist(libro: LibroInterface): void {
  libro.wishlist = false;
  }
}

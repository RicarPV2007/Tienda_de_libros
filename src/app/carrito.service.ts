import { Injectable } from '@angular/core';
import { LibroInterface } from './LibroArchive';
import { Item_carrito } from './carrito';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private items: Item_carrito[] = [];

  getItems(): Item_carrito[] {
    return this.items;
  }

  agregarLibro(libro: LibroInterface): void {
    const itemInicial = this.items.find(item => item.libro.id === libro.id);

    if (itemInicial) {
      itemInicial.cantidad++;
    } else {
      this.items.push({ libro, cantidad: 1 });
    }
  }

  quitarLibro(libroId: number): void {
    this.items = this.items.filter(item => item.libro.id !== libroId);
  }

  limpiarCarrito(): void {
    this.items = [];
  }

  getCantidadTotal(): number {
    return this.items.reduce((acc, item) => acc + item.cantidad, 0);
  }

  getTotal(): number {
    return this.items.reduce((acc, item) => acc + item.libro.price * item.cantidad, 0);
  }
}





import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LibroInterface } from '../LibroArchive';

@Component({
  selector: 'app-libro-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cards.html',
})
export class LibroCards {
  @Input() libro!: LibroInterface;

  @Output() agregarAlCarrito = new EventEmitter<LibroInterface>();

  onAgregarC() {
    this.agregarAlCarrito.emit(this.libro);
  }
  onAgregarL() {
    this.libro.wishlist = !this.libro.wishlist;
  }
}

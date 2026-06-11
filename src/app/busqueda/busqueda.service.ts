import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BusquedaService {

  private items = [
    { id: 1, nombre: 'Laptop HP', categoria: 'Tecnología', precio: 15000 },
    { id: 2, nombre: 'Mouse Logitech', categoria: 'Tecnología', precio: 500 },
    { id: 3, nombre: 'Teclado Mecánico', categoria: 'Tecnología', precio: 1200 },
    { id: 4, nombre: 'Monitor Samsung', categoria: 'Tecnología', precio: 8000 },
    { id: 5, nombre: 'Audífonos Sony', categoria: 'Audio', precio: 2500 }
  ];

  private categorias = ['Tecnología', 'Audio', 'Accesorios', 'Gaming'];

  getItems() {
    return this.items;
  }

  getCategorias() {
    return this.categorias;
  }

  getItem(id: number) {
    return this.items.find(i => i.id === id);
  }

  agregarItemAleatorio() {
    const nombres = ['Webcam', 'Micrófono', 'Hub USB', 'Memoria RAM', 'SSD'];
    const nombre = nombres[Math.floor(Math.random() * nombres.length)];
    const precio = Math.floor(Math.random() * 5000) + 500;
    const nuevoItem = {
      id: this.items.length + 1,
      nombre: nombre + ' ' + this.items.length,
      categoria: 'Tecnología',
      precio: precio
    };
    this.items.push(nuevoItem);
    return this.items;
  }

  actualizarCategoria(id: number, categoria: string) {
    const item = this.items.find(i => i.id === id);
    if (item) {
      item.categoria = categoria;
    }
  }
}
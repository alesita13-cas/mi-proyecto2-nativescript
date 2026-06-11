import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Dialogs, Animation } from '@nativescript/core';
import { BusquedaService } from '../busqueda.service';

@Component({
  selector: 'app-lista',
  templateUrl: './lista.component.html',
  styleUrls: ['./lista.component.css']
})
export class ListaComponent implements OnInit {

  items: any[] = [];
  busqueda: string = '';
  isRefreshing: boolean = false;

  constructor(
    private busquedaService: BusquedaService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit() {
    this.items = this.busquedaService.getItems();
  }

  verDetalle(id: number) {
    this.routerExtensions.navigate(['/busqueda/detalle'], {
      queryParams: { id }
    });
  }

  onRefresh(args: any) {
    this.isRefreshing = true;
    setTimeout(() => {
      this.items = this.busquedaService.agregarItemAleatorio();
      this.isRefreshing = false;
      args.object.refreshing = false;
    }, 1500);
  }

  mostrarCategorias(item: any) {
    const categorias = this.busquedaService.getCategorias();
    Dialogs.action({
      message: 'Selecciona una categoría',
      cancelButtonText: 'Cancelar',
      actions: categorias
    }).then(resultado => {
      if (resultado !== 'Cancelar') {
        this.busquedaService.actualizarCategoria(item.id, resultado);
        item.categoria = resultado;
        Dialogs.alert('Categoría actualizada a: ' + resultado);
      }
    });
  }

  mostrarToast() {
    Dialogs.alert({
      title: 'Info',
      message: '¡Lista actualizada correctamente!',
      okButtonText: 'OK'
    });
  }

  onDoubleTap(args: any) {
    const view = args.view;
    view.animate({
      rotate: 360,
      duration: 500
    });
  }
}
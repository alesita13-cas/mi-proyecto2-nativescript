import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { BusquedaService } from '../busqueda.service';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.component.html',
  styleUrls: ['./detalle.component.css']
})
export class DetalleComponent implements OnInit {

  item: any;
  nombreEditado: string = '';

  constructor(
    private busquedaService: BusquedaService,
    private route: ActivatedRoute,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.item = this.busquedaService.getItem(+params['id']);
      if (this.item) {
        this.nombreEditado = this.item.nombre;
      }
    });
  }

  guardar() {
    if (this.item) {
      this.item.nombre = this.nombreEditado;
    }
    this.routerExtensions.back();
  }

  goBack() {
    this.routerExtensions.back();
  }
}
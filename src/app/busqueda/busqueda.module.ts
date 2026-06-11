import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule, registerElement } from '@nativescript/angular';
import { BusquedaRoutingModule } from './busqueda-routing.module';
import { ListaComponent } from './lista/lista.component';
import { DetalleComponent } from './detalle/detalle.component';
import { MinimoTresCaracteresDirective } from './validador.directive';

registerElement('PullToRefresh', () => require('@nativescript/pulltorefresh').PullToRefresh);

@NgModule({
  declarations: [
    ListaComponent,
    DetalleComponent,
    MinimoTresCaracteresDirective
  ],
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    BusquedaRoutingModule
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class BusquedaModule { }
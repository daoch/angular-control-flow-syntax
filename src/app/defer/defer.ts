import { Component } from '@angular/core';

@Component({
  selector: 'app-defer',
  imports: [],
  templateUrl: './defer.html',
  styleUrl: './defer.scss',
})
export class Defer {
  //permite cargar contenido de forma diferida segun una condicion
  //mejora el rendimiento, aplica lazy loading ya que retrasa la carga de partes NO criticas.
  isImageVisible = false;

  showImage() {
    this.isImageVisible = true;
  }
}

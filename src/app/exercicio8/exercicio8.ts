import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exercicio8',
  imports: [FormsModule, CommonModule],
  templateUrl: './exercicio8.html',
  styleUrls: ['./exercicio8.css'],
  standalone: true,
})
export class Exercicio8 {
  codigo: string = '';
  resultado: string = '';

  somar() {
    if (this.codigo === '001') {
      this.resultado = 'Parafuso';
    } else if (this.codigo === '002') {
      this.resultado = 'Porca';
    } else if (this.codigo === '003') {
      this.resultado = 'Prego';
    } else {
      this.resultado = 'Diversos';
    }
  }
}

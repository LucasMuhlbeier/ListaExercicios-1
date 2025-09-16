import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exercicio2',
  imports: [FormsModule,CommonModule ],
  templateUrl: './exercicio2.html',
  styleUrl: './exercicio2.css',
})
export class Exercicio2 {
  valor1: number | null = null;
  valor2: number | null = null;
  resultado: number | null = null;

  somar() {
    let v1 = Number(this.valor1) || 0;
    let v2 = Number(this.valor2) || 0;
    this.resultado = v1 * v2;
  }

}

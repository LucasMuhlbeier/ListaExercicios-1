import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exercicio7',
  imports: [FormsModule,CommonModule],
  templateUrl: './exercicio7.html',
  styleUrl: './exercicio7.css'
})
export class Exercicio7 {
  valor1: number | null = null;
  resultado: string = '';

  somar() {
    let v1 = Number(this.valor1) || 0;

    if (v1 % 2 === 0) {
      this.resultado = "É par";
    } else {
      this.resultado = "É ímpar";
    }
  }
}


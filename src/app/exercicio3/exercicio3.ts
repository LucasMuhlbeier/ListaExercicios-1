import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exercicio3',
  imports: [FormsModule, CommonModule],
  templateUrl: './exercicio3.html',
  styleUrl: './exercicio3.css',
})
export class Exercicio3 {
  valor1: number | null = null;
  valor2: number | null = null;
  resultado: number | null = null;

  somar() {
    let v1 = Number(this.valor1) || 0;

    this.resultado = v1 * (1 / 100 + 1);
  }
}

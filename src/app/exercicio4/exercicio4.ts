import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exercicio4',
  imports: [FormsModule, CommonModule],
  templateUrl: './exercicio4.html',
  styleUrl: './exercicio4.css',
})
export class Exercicio4 {
  valor1: number | null = null;
  valor2: number | null = null;
  valor3: number | null = null;
  resultado: String | null = null;

  CalcularMedias() {
    const v1 = Number(this.valor1) || 0;
    const v2 = Number(this.valor2) || 0;
    const v3 = Number(this.valor3) || 0;

    let mediaAritmetica = (v1 + v2 + v3) / 3;

    let somaValoresPeso = v1 * 3 + v2 * 2 + v3 * 5;
    let somaPesos = 3 + 2 + 5;
    let mediaPonderada = somaValoresPeso / somaPesos;
    let somaMedias = mediaAritmetica + mediaPonderada;
    let mediaMedias = somaMedias / 2;

    this.resultado =
      'Media Aritmetica : ' +
      mediaAritmetica +
      '<br>' +
      'Media Ponderada : ' +
      mediaPonderada +
      '<br>' +
      'Soma das medias : ' +
      somaMedias +
      '<br>' +
      'media das medias : ' +
      mediaMedias +
      '<br>';
  }
}

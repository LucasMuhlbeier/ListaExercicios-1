import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exercicio6',
  imports: [FormsModule,CommonModule ],
  templateUrl: './exercicio6.html',
  styleUrl: './exercicio6.css'
})
export class Exercicio6 {
  valor1: number | null = null;
  valor2: number | null = null;
  valor3: number | null = null;
  valor4: number | null = null; 
  resultado: number | null = null;

  somar() {
    let v1 = Number(this.valor1) || 0;
    let v2 = Number(this.valor2) || 0;
    let v3 = Number(this.valor3) || 0;
    let v4 = Number(this.valor4) || 0;
    this.resultado = Math.min(v1, v2,v3,v4);
  }
}
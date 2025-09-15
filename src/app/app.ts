import { Component } from '@angular/core';
import { CriptografiaService } from './criptografia.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], // Importe o FormsModule para usar [(ngModel)]
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  mensagemOriginal: string = '';
  mensagemCriptografada: string = '';

  constructor(private criptografiaService: CriptografiaService) {}

  onCriptografar(): void {
    const mensagemUpperCase = this.mensagemOriginal.toUpperCase();
    this.mensagemCriptografada = this.criptografiaService.criptografar(mensagemUpperCase);
    console.log('Mensagem Criptografada:', this.mensagemCriptografada);
  }
}
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CriptografiaService {

  constructor() { }

  /**
   * Criptografa uma mensagem usando a Cifra de César com deslocamento de 3.
   * Apenas letras maiúsculas de A-Z são processadas.
   *
   * @param mensagem A mensagem de texto a ser criptografada.
   * @returns A mensagem criptografada.
   */
  criptografar(mensagem: string): string {
    const deslocamento = 3;
    let resultado = '';

    for (let i = 0; i < mensagem.length; i++) {
      let char = mensagem[i];

      // Processa apenas letras maiúsculas
      if (char >= 'A' && char <= 'Z') {
        const codigoAscii = char.charCodeAt(0);

        // Aplica o deslocamento, garantindo que o valor não saia do intervalo A-Z
        let codigoCifrado = codigoAscii + deslocamento;

        // Se o código ultrapassar Z, ele "volta" para o início do alfabeto
        if (codigoCifrado > 'Z'.charCodeAt(0)) {
          codigoCifrado = codigoCifrado - 'Z'.charCodeAt(0) + 'A'.charCodeAt(0) - 1;
        }

        // Converte o código ASCII de volta para um caractere e adiciona ao resultado
        char = String.fromCharCode(codigoCifrado);
      }

      resultado += char;
    }

    return resultado;
  }
}
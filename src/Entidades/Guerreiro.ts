import { Personagem } from "./Personagem";
import { Util } from "../utilidades/Util";


export class Guerreiro extends Personagem {

  constructor(nome: string) {

    super(
      nome + " Guerreiro",    // Nome do personagem
      Util.randomizar(1, 1000), // Força: determina o poder de ataque (1 a 1000)
      0,                        // Habilidade Mental: não utilizada pelo guerreiro
      0,                        // Poder de Ataque: será calculado baseado na força
      Util.randomizar(0, 50),   // Esquiva: chance de evitar ataques (0 a 50%)
      Util.randomizar(0, 90),   // Resistência: redução de dano recebido (0 a 90%)
      0,                        // Vida Atual: será definida como vida máxima
      Util.randomizar(1, 40_000) // Vida Máxima: valor aleatório entre 1 e 40.000
    );

    this._poderDeAtaque = this._forca * 10;
    

    this._vidaAtual = this._vidaMaxima;
  }

  

  public atacar(oponente: Personagem): void {
    console.log(`${this._nome} atacou ${oponente.nome} com sua espada!`);
    this.realizarAtaque(oponente);
    oponente.contraAtacar(this);
  }


  public contraAtacar(oponente: Personagem): void {
    console.log(`${this._nome} contra-atacou ${oponente.nome} com fúria!`);
    this.realizarAtaque(oponente);
  }

  public aprimorarHabilidadePrincipal(): void {
    this._forca *= 1.1;
    this.atualizarPoderDeAtaque();
    console.log(`${this._nome} ficou mais forte! Nova força: ${this._forca.toFixed(1)}`);
  }

  private atualizarPoderDeAtaque(): void {
    this._poderDeAtaque = this._forca * 10;
  }

  public regenerarVida(): void {
    const curaRecebida = this._vidaMaxima * 0.1;
    this._vidaAtual += curaRecebida;

    if (this._vidaAtual > this._vidaMaxima) {
      this._vidaAtual = this._vidaMaxima;
    }
    console.log(`${this._nome} descansou e recuperou ${curaRecebida.toFixed(1)} pontos de vida`);
  }

  private realizarAtaque(oponente: Personagem): void {
    const acertou: boolean = Util.randomizar(0, 100) > oponente.esquiva;
    if (acertou) {
      const danoCausado: number = (1 - oponente.resistencia / 100) * this._poderDeAtaque;
      oponente.vidaAtual = oponente.vidaAtual - danoCausado;
      console.log(`${this._nome} causou ${danoCausado.toFixed(1)} de dano em ${oponente.nome}`);

      if (oponente.vidaAtual <= 0) {
        throw new Error(`${oponente.nome} foi derrotado em combate glorioso!`);
      }
    } else {

      console.log(`${oponente.nome} esquivou-se habilmente do ataque de ${this._nome}!`);
    }
  }
}

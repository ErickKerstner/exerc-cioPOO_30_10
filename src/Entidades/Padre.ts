import { Personagem } from "./Personagem";
import { Util } from "../utilidades/Util";

export class Priest extends Personagem {
  constructor(nome: string) {
    super(
      nome + " Padre", // Nome do personagem
      0, // Força
      0, // Habilidade Mental
      0, // Poder de Ataque
      0, // Esquiva
      0, // Resistência
      0, // Vida Atual (será definida abaixo)
      Util.randomizar(1, 8_000) // Vida Máxima aleatória entre 1 e 8000
    );

    this._vidaAtual = this._vidaMaxima;
  }

  public atacar(oponente: Personagem): void {
    console.log(`${this._nome} tentou converter ${oponente.nome}`);

    this.tentarConverter(oponente);

    oponente.contraAtacar(this);
  }

  public contraAtacar(oponente: Personagem): void {
    console.log(
      `${this._nome} tentou converter ${oponente.nome} gritando "Sai satanás!"`
    );

    this.tentarConverter(oponente);
  }

  public aprimorarHabilidadePrincipal(): void {
    throw new Error(
      "O Padre não pode aprimorar habilidades - ele já é abençoado!"
    );
  }

  public regenerarVida(): void {
    const curaRecebida = this._vidaMaxima * 0.1;
    this._vidaAtual += curaRecebida;

    if (this._vidaAtual > this._vidaMaxima) {
      this._vidaAtual = this._vidaMaxima;
    }

    console.log(
      `${this._nome} rezou e recuperou ${curaRecebida.toFixed(
        1
      )} pontos de vida`
    );
  }

  private tentarConverter(oponente: Personagem) {
    const chanceDeConverter = 40;
    const acertou: boolean = Util.randomizar(0, 100) < chanceDeConverter;

    if (acertou) {
      oponente.vidaAtual = 0;
      console.log(
        `\x1b[32m${oponente.nome} foi convertido! Bem-vindo ao reino de Deus!\x1b[0m`
      );
    } else {
      console.log(`${oponente.nome} resistiu à conversão!`);
    }
  }
}

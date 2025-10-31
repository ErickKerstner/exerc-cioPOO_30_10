export class Personagem {
  constructor(
    protected _nome: string,
    protected _forca: number,
    protected _habilidadeMental: number,
    protected _poderDeAtaque: number,
    protected _esquiva: number,
    protected _resistencia: number,
    protected _vidaAtual: number,
    protected _vidaMaxima: number
  ) {}

  public atacar(personagem: Personagem): void {
    console.log(`${this.nome} atacou ${personagem.nome}`);
  }
  public contraAtacar(personagem: Personagem): void {
    console.log(`${this.nome} contra-atacou ${personagem.nome}`);
  }
  public aprimorarHabilidadePrincipal(): void {
    console.log(`${this.nome} aprimorou sua habilidade principal.`);
  }
  public regenerarVida(): void {
    console.log(`${this.nome} regenerou vida.`);
  }
 
  public get esquiva(): number {
    return this._esquiva;
  }
  public get vidaAtual(): number {
    return this._vidaAtual;
  }
  public get poderDeAtaque(): number {
    return this._poderDeAtaque;
  }
  public get resistencia(): number {
    return this._resistencia;
  }
  public get nome(): string {
    return this._nome;
  }


  public set vidaAtual(vidaAtual: number) {
    this._vidaAtual = vidaAtual;
  }

  public relatorio(): string {
    return `${this._nome}: ${this._vidaAtual.toFixed(1)}/${this._vidaMaxima}`;
  }
}

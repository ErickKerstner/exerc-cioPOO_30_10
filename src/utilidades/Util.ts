export class Util {
  public static randomizar(minimo: number, maximo: number): number {
    const min = Math.ceil(minimo);
    const max = Math.floor(maximo);
    // Calcula um número aleatório dentro do intervalo [min, max]
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}

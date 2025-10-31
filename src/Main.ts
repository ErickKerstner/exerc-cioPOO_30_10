import prompt from "prompt-sync";
import { Guerreiro } from "./Entidades/Guerreiro";
import { Priest } from "./Entidades/Padre";
import { Personagem } from "./Entidades/Personagem";
import { Util } from "./utilidades/Util";


const teclado = prompt();


let personagens: Personagem[] = [];


personagens.push(new Priest("Do balão"));
personagens.push(new Priest("Kelmon"));
personagens.push(new Priest("Edécio"));
personagens.push(new Priest("Moncks"));
personagens.push(new Priest("Aramanu"));
personagens.push(new Priest("Poderoso Castiga"));
personagens.push(new Priest("Fábio de Melo"));
personagens.push(new Guerreiro("Manuel Gomes"));
personagens.push(new Guerreiro("9 dedos o"));
personagens.push(new Guerreiro("Capitão da Pátria americana"));


while (true) {

  console.log(`---- Personagens Na arena (${personagens.length}) ----`);
  personagens.forEach((personagem) => console.log(personagem.relatorio()));


  if (personagens.length === 1) {
    break;
  }
  console.log("-".repeat(30));


  teclado("Press ENTER para iniciar a batalha\n");
  try {
   
    const atacantePosicao = Util.randomizar(0, personagens.length - 1);
    const atacadoPosicao = Util.randomizar(0, personagens.length - 1);

   
    if (atacantePosicao !== atacadoPosicao) {
      const atacante = personagens[atacantePosicao];
      const atacado = personagens[atacadoPosicao];

      if (atacante && atacado) {
        atacante.atacar(atacado);
      console.log(atacante.relatorio());
      console.log(atacado.relatorio());
      console.log("\n");
      console.log(".".repeat(20));
      }
    }
  } catch (remove) {    personagens = personagens.filter((personagem) => personagem.vidaAtual > 0);

    console.log((remove as any).message);
  }
}


if (personagens[0]) {
  console.log(`\nO vencedor foi \x1b[32m ${personagens[0].nome}\x1b[0m O locumeu, BEMMMM Legal`);
} else {
  console.log("\nNinguem morreu, que pena!");
}
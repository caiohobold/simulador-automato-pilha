import { expandir, NAO_TERMINAIS } from "./grammar";
import type { NT, RegistroEtapa, SimboloP, Terminal } from "./types";

const ehNaoTerminal = (s: string): boolean => {
  return NAO_TERMINAIS.includes(s as NT);
};
const ehTerminal = (s: string): boolean => {
  return ["a", "b", "c"].includes(s);
};

export const simularAP = (
  entrada: string
): { aceito: boolean; rastreio: RegistroEtapa[] } => {
  const fita = entrada;
  let cabecote = 0;
  const pilha: SimboloP[] = []; // base -> topo: index 0 .. last
  const rastreio: RegistroEtapa[] = [];
  let etapa = 0;
  let estado = "q0";

  // ETAPA 0: Configuração inicial
  rastreio.push({
    etapa: 0,
    estado: "q0",
    entradaRestante: fita,
    pilha: "ε",
    transicao: "Configuração inicial",
  });

  // ETAPA 1: transição inicial empilhando S
  estado = "q1";
  pilha.push("S");
  rastreio.push({
    etapa: 1,
    estado,
    entradaRestante: fita,
    pilha: pilha.join(""),
    transicao: "δ̅(q0, ε, ε) = (q1, S) - início, empilha S",
  });
  etapa = 1;

  // Loop principal
  while (true) {
    // lookahead atual
    const lookahead: Terminal | null =
      cabecote < fita.length ? (fita[cabecote] as Terminal) : null;

    // aceitação: pilha vazia e fita consumida
    if (pilha.length === 0 && lookahead === null) {
      estado = "q2";
      rastreio.push({
        etapa: etapa + 1,
        estado,
        entradaRestante: "",
        pilha: "ε",
        transicao:
          "δ̅(q1, ε, ε) = (q2, ε) - fim, aceita se pilha e entrada estão vazias",
      });
      return { aceito: true, rastreio };
    }

    // pilha vazia mas ainda há entrada -> rejeição
    if (pilha.length === 0 && lookahead !== null) {
      rastreio.push({
        etapa: etapa + 1,
        estado: "q_rejeitada",
        entradaRestante: fita.slice(cabecote),
        pilha: "ε",
        transicao: "Rejeição — pilha vazia com entrada restante",
      });
      return { aceito: false, rastreio };
    }

    const topo = pilha[pilha.length - 1];

    // Se topo é NÃO-TERMINAL
    if (ehNaoTerminal(topo)) {
      const producao = expandir(topo as NT, lookahead);

      if (!producao) {
        rastreio.push({
          etapa: etapa + 1,
          estado,
          entradaRestante: fita.slice(cabecote),
          pilha: pilha.length === 0 ? "ε" : pilha.join(""),
          transicao: `Falha: δ̅(q1, ${lookahead ?? "ε"}, ${topo}) não definida`,
        });
        return { aceito: false, rastreio };
      }

      // Caso especial: produção é UM ÚNICO TERMINAL (ex.: C -> c, B -> b)
      if (producao.length === 1 && ehTerminal(producao[0] as string)) {
        const t = producao[0] as Terminal;
        // Só podemos aplicar δ̅(q1, t, NT) = (q1, ε) se lookahead for t
        if (lookahead === t) {
          // pop NT e consome terminal (em 1 etapa)
          pilha.pop();
          cabecote++;

          etapa++;
          rastreio.push({
            etapa,
            estado,
            entradaRestante: fita.slice(cabecote),
            pilha: pilha.length === 0 ? "ε" : pilha.join(""),
            transicao: `δ̅(q1, ${t}, ${topo}) = (q1, ε) - produção ${topo} -> ${t}`,
          });

          // volta ao loop
          continue;
        } else {
          // não há match com o lookahead -> falha
          rastreio.push({
            etapa: etapa + 1,
            estado,
            entradaRestante: fita.slice(cabecote),
            pilha: pilha.length === 0 ? "ε" : pilha.join(""),
            transicao: `Falha: δ̅(q1, ${
              lookahead ?? "ε"
            }, ${topo}) não definida (esperado '${t}')`,
          });
          return { aceito: false, rastreio };
        }
      }

      // Aplica produção: pop NT e empilha RHS (direita -> esquerda)
      pilha.pop();
      for (let i = producao.length - 1; i >= 0; i--) pilha.push(producao[i]);

      etapa++;
      rastreio.push({
        etapa,
        estado,
        entradaRestante: fita.slice(cabecote),
        pilha: pilha.length === 0 ? "ε" : pilha.join(""),
        transicao: `δ̅(q1, ε, ${topo}) = (q1, ${producao.join(
          ""
        )}) - produção ${topo} -> ${producao.join("")}`,
      });

      // Se o novo topo for terminal E casar com lookahead, consumimos em etapa separada
      const novoTopo = pilha[pilha.length - 1];
      const novoLookahead: Terminal | null =
        cabecote < fita.length ? (fita[cabecote] as Terminal) : null;

      if (ehTerminal(novoTopo) && novoTopo === novoLookahead) {
        pilha.pop();
        cabecote++;
        etapa++;
        rastreio.push({
          etapa,
          estado,
          entradaRestante: fita.slice(cabecote),
          pilha: pilha.length === 0 ? "ε" : pilha.join(""),
          transicao: `δ̅(q1, ${novoTopo}, ${novoTopo}) = (q1, ε) - consome ${novoTopo}`,
        });
      }

      continue;
    }

    // topo é TERMINAL
    if (ehTerminal(topo)) {
      // Caso normal: consumir se lookahead casar
      if (lookahead === topo) {
        pilha.pop();
        cabecote++;
        etapa++;
        rastreio.push({
          etapa,
          estado,
          entradaRestante: fita.slice(cabecote),
          pilha: pilha.length === 0 ? "ε" : pilha.join(""),
          transicao: `δ̅(q1, ${topo}, ${topo}) = (q1, ε) - consome ${topo}`,
        });
        continue;
      } else {
        rastreio.push({
          etapa: etapa + 1,
          estado,
          entradaRestante: fita.slice(cabecote),
          pilha: pilha.length === 0 ? "ε" : pilha.join(""),
          transicao: `Falha: δ̅(q1, ${lookahead ?? "ε"}, ${topo}) não definida`,
        });
        return { aceito: false, rastreio };
      }
    }

    // Caso inesperado
    rastreio.push({
      etapa: etapa + 1,
      estado,
      entradaRestante: fita.slice(cabecote),
      pilha: pilha.length === 0 ? "ε" : pilha.join(""),
      transicao: `Símbolo inesperado: ${topo}`,
    });
    return { aceito: false, rastreio };
  }
};

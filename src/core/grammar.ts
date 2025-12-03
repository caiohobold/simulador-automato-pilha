import type { NT, SimboloP, Terminal } from "./types";

// Conjuntos de símbolos
export const NAO_TERMINAIS: NT[] = ["S", "C", "B", "D"];
export const TERMINAIS: Terminal[] = ["a", "b", "c"];

/**
 * expandir: devolve a produção correspondente ao não-terminal e lookahead.
 * Se não houver produção válida, retorna null.
 */
export const expandir = (
  nt: NT,
  lookahead: Terminal | null
): SimboloP[] | null => {
  switch (nt) {
    case "S":
      if (lookahead === "a") return ["a", "D"];
      if (lookahead === "c") return ["c", "C"];
      return null;

    case "C":
      return ["c"];

    case "B":
      return ["b"];

    case "D":
      if (lookahead === "a") return ["a", "D", "B"];
      if (lookahead === "c") return ["c", "C", "B"];
      return null;

    default:
      return null;
  }
};

/**
 * validarSimbolos: verifica se a string de entrada contém apenas símbolos válidos.
 */
export const validarSimbolos = (
  entrada: string
): { valido: boolean; erro?: string } => {
  if (entrada === "") return { valido: true };

  // aqui faz tipo um regex pra verificar se pode aceitar ou não
  if (!/^[abc]+$/.test(entrada)) {
    return {
      valido: false,
      erro: "Entrada contém símbolos inválidos. Use apenas a, b, c.",
    };
  }

  return { valido: true };
};

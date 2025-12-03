export type NT = "S" | "C" | "B" | "D"; // Não-terminais
export type Terminal = "a" | "b" | "c"; // Terminais
export type SimboloP = NT | Terminal; // Símbolo da Pilha

export interface RegistroEtapa {
  etapa: number;
  estado: string;
  entradaRestante: string;
  pilha: string;
  transicao: string;
}

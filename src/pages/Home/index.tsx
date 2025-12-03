import { useState } from "react";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import { simularAP } from "../../core/pda";
import InputForm from "../../components/InputForm";
import ResultBox from "../../components/ResultBox";
import StepsTable from "../../components/StepsTable";
import type { RegistroEtapa } from "../../core/types";
import { validarSimbolos } from "../../core/grammar";

const Home = () => {
  const [etapas, setEtapas] = useState<RegistroEtapa[]>([]);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRun = (input: string) => {
    setError(null);
    setResult(null);
    setEtapas([]);

    const validacao = validarSimbolos(input);
    if (!validacao.valido) {
      setError(validacao.erro ?? null);
      return;
    }

    const { aceito, rastreio } = simularAP(input);
    setEtapas(rastreio);
    const resultado = aceito ? "Aceita" : "Rejeita";
    setResult(resultado);
  };

  return (
    <Paper sx={{ p: 2 }} elevation={3}>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Box sx={{ position: "sticky", top: 16 }}>
            <InputForm onRun={handleRun} error={error} />
            <Box sx={{ mt: 2 }}>
              <ResultBox result={result} />
            </Box>
          </Box>
        </Grid>

        <Grid item xs={12} md={8}>
          <StepsTable etapas={etapas} />
        </Grid>
      </Grid>
    </Paper>
  );
};

export default Home;

import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Box from "@mui/material/Box";

interface IInputForm {
  onRun: (input: string) => void;
  error?: string | null;
}

const InputForm = (props: IInputForm) => {
  const { onRun, error } = props;
  const [value, setValue] = useState("");

  const inserirExemplo = (ex: string) => {
    setValue(ex);
    onRun(ex);
  };

  return (
    <Stack spacing={2}>
      <Tooltip title="Use apenas os símbolos: a, b, c. Ex.: aaaccbbb">
        <TextField
          label="Palavra (fita)"
          value={value}
          onChange={(e) => setValue(e.target.value.trim())}
          helperText={
            error ?? "Símbolos válidos: a, b, c (vazio também é válido)."
          }
          error={!!error}
        />
      </Tooltip>

      <Button variant="contained" onClick={() => onRun(value)}>
        Iniciar simulação
      </Button>

      <Box sx={{ display: "flex", gap: 1 }}>
        <Button variant="outlined" onClick={() => inserirExemplo("aaaccbbb")}>
          Teste aceito (aaaccbbb)
        </Button>
        <Button variant="outlined" onClick={() => inserirExemplo("abc")}>
          Teste rejeitado (abc)
        </Button>
        <Button
          variant="text"
          onClick={() => {
            setValue("");
            onRun("");
          }}
        >
          Testar vazio (ε)
        </Button>
      </Box>
    </Stack>
  );
};

export default InputForm;

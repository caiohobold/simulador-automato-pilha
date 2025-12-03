import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";

interface IResultBox {
  result: string | null;
}

const ResultBox = (props: IResultBox) => {
  const { result } = props;
  return (
    <Stack>
      {result === "Aceita" && (
        <Alert severity="success">Palavra aceita pela gramática.</Alert>
      )}
      {result === "Rejeita" && (
        <Alert severity="error">Palavra rejeitada pela gramática.</Alert>
      )}
      {result === null && <Alert severity="info">Aguardando execução...</Alert>}
    </Stack>
  );
};

export default ResultBox;

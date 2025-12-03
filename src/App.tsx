import { Box, Container, Typography } from "@mui/material";
import Home from "./pages/Home";

const App = () => {
  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Simulador de Autômato de Pilha (AP) - Trabalho Final
        </Typography>
        <Home />
      </Box>
    </Container>
  );
};

export default App;

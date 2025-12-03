import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import type { RegistroEtapa } from "../../core/types";

interface IStepsTable {
  etapas: RegistroEtapa[];
}

const StepsTable = (props: IStepsTable) => {
  const { etapas } = props;
  return (
    <TableContainer component={Paper} sx={{ maxHeight: 600 }}>
      <Table stickyHeader size="small">
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Estado</TableCell>
            <TableCell>Entrada restante</TableCell>
            <TableCell>Pilha (base → topo)</TableCell>
            <TableCell>Transição aplicada</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {etapas.map((s) => (
            <TableRow key={s.estado}>
              <TableCell>{s.etapa}</TableCell>
              <TableCell>{s.estado}</TableCell>
              <TableCell>
                {s.entradaRestante === "" ? "ε" : s.entradaRestante}
              </TableCell>
              <TableCell>{s.pilha === "" ? "ε" : s.pilha}</TableCell>
              <TableCell>{s.transicao}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default StepsTable;

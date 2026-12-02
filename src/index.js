import { ContratoAlquiler } from "./domain/ContratoAlquiler.js";
import { MemoriaContratoRepo } from "./infrastructure/MemoriaContratoRepo.js";
import { WhatsAppNotificador } from "./infrastructure/WhatsAppNotificador.js";
import { PagoTransferencia } from "./payments/PagoTransferencia.js";
import { ServicioCobros } from "./services/ServicioCobros.js";

const contrato1 = new ContratoAlquiler({
  id: "CTR-101",
  inquilino: "Ana Martínez",
  telefono: "+50370001234",
  propiedad: "Apartamento 4B",
  montoMensual: 350,
  diaVencimiento: 5
});

const repo = new MemoriaContratoRepo([contrato1]);
const notificador = new WhatsAppNotificador();

const servicioCobros = new ServicioCobros({
  repositorioContratos: repo,
  notificador
});

const metodo = new PagoTransferencia("998877");
const recibo = servicioCobros.registrarCobro({
  contratoId: "CTR-101",
  metodoPago: metodo,
  diasRetraso: 2
});

console.log("Recibo generado:", recibo);

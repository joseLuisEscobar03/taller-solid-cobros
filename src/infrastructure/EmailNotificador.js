import { NotificadorInquilino } from "../interfaces/NotificadorInquilino.js";

export class EmailNotificador extends NotificadorInquilino {
  enviarConfirmacionPago(contrato, monto, referencia) {
    console.log(
      `[Email enviado] Para: ${contrato.inquilino} | Asunto: Recibo de alquiler ${contrato.propiedad} | Monto: $${monto} | Ref: ${referencia}`
    );
  }
}
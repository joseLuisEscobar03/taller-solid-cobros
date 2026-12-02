import { NotificadorInquilino } from "../interfaces/NotificadorInquilino.js";

export class WhatsAppNotificador extends NotificadorInquilino {
  enviarConfirmacionPago(contrato, monto, referencia) {
    console.log(
      `[WhatsApp -> ${contrato.telefono}] Hola ${contrato.inquilino}, recibimos tu pago de $${monto} por ${contrato.propiedad}. Ref: ${referencia}`
    );
  }
}
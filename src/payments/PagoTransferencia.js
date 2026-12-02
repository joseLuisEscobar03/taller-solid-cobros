import { MetodoPago } from "../domain/MetodoPago.js";

export class PagoTransferencia extends MetodoPago {
  constructor(numeroComprobante) {
    super();
    this.numeroComprobante = numeroComprobante;
  }

  procesar(monto) {
    if (!this.numeroComprobante) {
      return { exito: false, referencia: null, detalle: "Falta número de comprobante" };
    }
    return {
      exito: true,
      referencia: `TRANSF-${this.numeroComprobante}`,
      detalle: `Transferencia validada por $${monto}`
    };
  }
}
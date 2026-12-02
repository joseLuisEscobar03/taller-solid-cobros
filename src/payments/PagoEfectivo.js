import { MetodoPago } from "../domain/MetodoPago.js";

export class PagoEfectivo extends MetodoPago {
  procesar(monto) {
    return {
      exito: true,
      referencia: `EFECTIVO-${Date.now()}`,
      detalle: `Cobro en efectivo recibido por $${monto}`
    };
  }
}
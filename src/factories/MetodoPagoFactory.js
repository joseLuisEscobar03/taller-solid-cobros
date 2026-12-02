import { PagoEfectivo } from "../payments/PagoEfectivo.js";
import { PagoTransferencia } from "../payments/PagoTransferencia.js";
import { PagoTarjeta } from "../payments/PagoTarjeta.js";

export class MetodoPagoFactory {
  static crear({ tipo, numeroComprobante, ultimosCuatroDigitos }) {
    switch (tipo) {
      case "efectivo":
        return new PagoEfectivo();
      case "transferencia":
        return new PagoTransferencia(numeroComprobante);
      case "tarjeta":
        return new PagoTarjeta(ultimosCuatroDigitos);
      default:
        throw new Error(`Método de pago no soportado: ${tipo}`);
    }
  }
}
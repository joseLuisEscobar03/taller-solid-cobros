import { MetodoPago } from "../domain/MetodoPago.js";

export class PagoTarjeta extends MetodoPago {
  constructor(ultimosCuatroDigitos) {
    super();
    this.ultimosCuatroDigitos = ultimosCuatroDigitos;
  }

  procesar(monto) {
    if (!this.ultimosCuatroDigitos || this.ultimosCuatroDigitos.length !== 4) {
      return { exito: false, referencia: null, detalle: "Tarjeta inválida" };
    }
    return {
      exito: true,
      referencia: `TARJ-${this.ultimosCuatroDigitos}-${Date.now()}`,
      detalle: `Cargo aprobado a tarjeta terminada en ${this.ultimosCuatroDigitos} por $${monto}`
    };
  }
}
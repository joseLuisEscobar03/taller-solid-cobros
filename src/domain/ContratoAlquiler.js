export class ContratoAlquiler {
  constructor({ id, inquilino, telefono, propiedad, montoMensual, diaVencimiento }) {
    this.id = id;
    this.inquilino = inquilino;
    this.telefono = telefono;
    this.propiedad = propiedad;
    this.montoMensual = montoMensual;
    this.diaVencimiento = diaVencimiento;
    this.pagado = false;
  }

  calcularTotalAPagar(diasRetraso = 0) {
    const tasaMoraDiaria = 0.02; // 2% por día de atraso
    const recargo = diasRetraso > 0 ? this.montoMensual * tasaMoraDiaria * diasRetraso : 0;
    return Number((this.montoMensual + recargo).toFixed(2));
  }

  marcarComoPagado() {
    this.pagado = true;
  }
}
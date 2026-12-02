export class ServicioCobros {
  constructor({ repositorioContratos, notificador }) {
    this.repositorioContratos = repositorioContratos;
    this.notificador = notificador;
  }

  async registrarCobro({ contratoId, metodoPago, diasRetraso = 0 }) {
    const contrato = await this.repositorioContratos.buscarPorId(contratoId);
    if (!contrato) {
      throw new Error(`Contrato ${contratoId} no encontrado`);
    }
    if (contrato.pagado) {
      throw new Error(`El contrato ${contratoId} ya se encuentra pagado`);
    }

    const total = contrato.calcularTotalAPagar(diasRetraso);
    const resultadoPago = metodoPago.procesar(total);

    if (!resultadoPago.exito) {
      throw new Error(`Error al procesar pago: ${resultadoPago.detalle}`);
    }

    contrato.marcarComoPagado();
    await this.repositorioContratos.actualizar(contrato);
    this.notificador.enviarConfirmacionPago(contrato, total, resultadoPago.referencia);

    return {
      contratoId: contrato.id,
      totalPagado: total,
      referencia: resultadoPago.referencia
    };
  }
}
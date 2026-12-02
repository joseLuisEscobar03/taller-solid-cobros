import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { ContratoAlquiler } from "../src/domain/ContratoAlquiler.js";
import { MemoriaContratoRepo } from "../src/infrastructure/MemoriaContratoRepo.js";
import { NotificadorInquilino } from "../src/interfaces/NotificadorInquilino.js";
import { PagoEfectivo } from "../src/payments/PagoEfectivo.js";
import { PagoTarjeta } from "../src/payments/PagoTarjeta.js";
import { ServicioCobros } from "../src/services/ServicioCobros.js";

class NotificadorSpy extends NotificadorInquilino {
  constructor() {
    super();
    this.mensajesEnviados = [];
  }

  enviarConfirmacionPago(contrato, monto, referencia) {
    this.mensajesEnviados.push({ contratoId: contrato.id, monto, referencia });
  }
}

describe("ServicioCobros - Reglas de Negocio y SOLID", () => {
  it("debe registrar un cobro sin mora correctamente y notificar al inquilino", async () => {
    const contrato = new ContratoAlquiler({
      id: "CTR-01",
      inquilino: "Carlos Pérez",
      telefono: "+50370000001",
      propiedad: "Casa 12",
      montoMensual: 400,
      diaVencimiento: 5
    });

    const repo = new MemoriaContratoRepo([contrato]);
    const notificador = new NotificadorSpy();
    const servicio = new ServicioCobros({ repositorioContratos: repo, notificador });

    const recibo = await servicio.registrarCobro({
      contratoId: "CTR-01",
      metodoPago: new PagoEfectivo(),
      diasRetraso: 0
    });

    const contratoActualizado = await repo.buscarPorId("CTR-01");
    assert.equal(recibo.totalPagado, 400);
    assert.equal(contratoActualizado.pagado, true);
    assert.equal(notificador.mensajesEnviados.length, 1);
  });

  it("debe calcular el recargo por mora (2% diario) cuando hay días de retraso", async () => {
    const contrato = new ContratoAlquiler({
      id: "CTR-02",
      inquilino: "María López",
      telefono: "+50370000002",
      propiedad: "Apto 3A",
      montoMensual: 500,
      diaVencimiento: 1
    });

    const repo = new MemoriaContratoRepo([contrato]);
    const notificador = new NotificadorSpy();
    const servicio = new ServicioCobros({ repositorioContratos: repo, notificador });

    const recibo = await servicio.registrarCobro({
      contratoId: "CTR-02",
      metodoPago: new PagoTarjeta("8899"),
      diasRetraso: 3
    });

    assert.equal(recibo.totalPagado, 530);
  });

  it("debe lanzar un error si se intenta cobrar un contrato ya pagado", async () => {
    const contrato = new ContratoAlquiler({
      id: "CTR-03",
      inquilino: "Pedro Ruiz",
      telefono: "+50370000003",
      propiedad: "Local 1",
      montoMensual: 300,
      diaVencimiento: 10
    });

    const repo = new MemoriaContratoRepo([contrato]);
    const notificador = new NotificadorSpy();
    const servicio = new ServicioCobros({ repositorioContratos: repo, notificador });

    await servicio.registrarCobro({
      contratoId: "CTR-03",
      metodoPago: new PagoEfectivo()
    });

    await assert.rejects(
      async () => {
        await servicio.registrarCobro({
          contratoId: "CTR-03",
          metodoPago: new PagoEfectivo()
        });
      },
      { message: "El contrato CTR-03 ya se encuentra pagado" }
    );
  });
});
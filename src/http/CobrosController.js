import { MetodoPagoFactory } from "../factories/MetodoPagoFactory.js";

export class CobrosController {
  constructor({ servicioCobros, repositorioContratos }) {
    this.servicioCobros = servicioCobros;
    this.repositorioContratos = repositorioContratos;
  }

  listarContratos = async (req, res) => {
    try {
      const contratos = await this.repositorioContratos.listarTodos();
      res.status(200).json({ ok: true, data: contratos });
    } catch (error) {
      res.status(500).json({ ok: false, error: error.message });
    }
  };

  registrarCobro = async (req, res) => {
    try {
      const { contratoId, metodo, numeroComprobante, ultimosCuatroDigitos, diasRetraso } = req.body;

      if (!contratoId || !metodo) {
        return res.status(400).json({
          ok: false,
          error: "Los campos 'contratoId' y 'metodo' son obligatorios"
        });
      }

      const metodoPago = MetodoPagoFactory.crear({
        tipo: metodo,
        numeroComprobante,
        ultimosCuatroDigitos
      });

      const recibo = await this.servicioCobros.registrarCobro({
        contratoId,
        metodoPago,
        diasRetraso: Number(diasRetraso || 0)
      });

      return res.status(201).json({ ok: true, recibo });
    } catch (error) {
      const status = error.message.includes("no encontrado") ? 404 : 400;
      return res.status(status).json({ ok: false, error: error.message });
    }
  };
}
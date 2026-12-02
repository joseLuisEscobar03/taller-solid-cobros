import { RepositorioContratos } from "../interfaces/RepositorioContratos.js";

export class MemoriaContratoRepo extends RepositorioContratos {
  constructor(contratosIniciales = []) {
    super();
    this.contratos = new Map(contratosIniciales.map(c => [c.id, c]));
  }

  async buscarPorId(id) {
    return this.contratos.get(id) || null;
  }

  async actualizar(contrato) {
    this.contratos.set(contrato.id, contrato);
  }

  async listarTodos() {
    return Array.from(this.contratos.values());
  }
}
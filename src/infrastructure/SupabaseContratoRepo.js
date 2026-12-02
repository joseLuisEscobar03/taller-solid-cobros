import { createClient } from "@supabase/supabase-js";
import { RepositorioContratos } from "../interfaces/RepositorioContratos.js";
import { ContratoAlquiler } from "../domain/ContratoAlquiler.js";

export class SupabaseContratoRepo extends RepositorioContratos {
  constructor(supabaseUrl, supabaseKey) {
    super();
    this.supabase = createClient(supabaseUrl, supabaseKey);
  }

  #mapearAEntidad(fila) {
    const contrato = new ContratoAlquiler({
      id: fila.id,
      inquilino: fila.inquilino,
      telefono: fila.telefono,
      propiedad: fila.propiedad,
      montoMensual: Number(fila.monto_mensual),
      diaVencimiento: fila.dia_vencimiento
    });
    if (fila.pagado) contrato.marcarComoPagado();
    return contrato;
  }

  async buscarPorId(id) {
    const { data, error } = await this.supabase
      .from("contratos")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) return null;
    return this.#mapearAEntidad(data);
  }

  async actualizar(contrato) {
    const { error } = await this.supabase
      .from("contratos")
      .update({ pagado: contrato.pagado })
      .eq("id", contrato.id);

    if (error) throw new Error(`Error al actualizar en Supabase: ${error.message}`);
  }

  async listarTodos() {
    const { data, error } = await this.supabase
      .from("contratos")
      .select("*")
      .order("id", { ascending: true });

    if (error) throw new Error(`Error al listar contratos: ${error.message}`);
    return data.map(fila => this.#mapearAEntidad(fila));
  }
}
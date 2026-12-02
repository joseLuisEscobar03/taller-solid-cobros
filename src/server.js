import "dotenv/config";
import express from "express";
import { ContratoAlquiler } from "./domain/ContratoAlquiler.js";
import { MemoriaContratoRepo } from "./infrastructure/MemoriaContratoRepo.js";
import { SupabaseContratoRepo } from "./infrastructure/SupabaseContratoRepo.js";
import { WhatsAppNotificador } from "./infrastructure/WhatsAppNotificador.js";
import { ServicioCobros } from "./services/ServicioCobros.js";
import { CobrosController } from "./http/CobrosController.js";

const app = express();
app.use(express.json());

// Inyección dinámica según el entorno
let repo;
if (process.env.SUPABASE_URL && process.env.SUPABASE_KEY) {
  repo = new SupabaseContratoRepo(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
  console.log("Modo persistencia: Supabase Cloud");
} else {
  repo = new MemoriaContratoRepo([
    new ContratoAlquiler({
      id: "CTR-101",
      inquilino: "Ana Martínez",
      telefono: "+50370001234",
      propiedad: "Apartamento 4B",
      montoMensual: 350,
      diaVencimiento: 5
    }),
    new ContratoAlquiler({
      id: "CTR-102",
      inquilino: "Luis Gómez",
      telefono: "+50371112222",
      propiedad: "Local Comercial 2",
      montoMensual: 600,
      diaVencimiento: 10
    })
  ]);
  console.log("Modo persistencia: Memoria Local");
}

const notificador = new WhatsAppNotificador();
const servicioCobros = new ServicioCobros({ repositorioContratos: repo, notificador });
const cobrosController = new CobrosController({ servicioCobros, repositorioContratos: repo });

app.get("/api/contratos", cobrosController.listarContratos);
app.post("/api/cobros", cobrosController.registrarCobro);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API RentaFácil SOLID corriendo en http://localhost:${PORT}`);
});
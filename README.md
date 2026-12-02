# API de Gestión de Cobros de Alquiler — Arquitectura SOLID

Backend modular desarrollado en **Node.js** y **Express** que implementa los cinco principios **SOLID** para gestionar contratos de alquiler, cálculo automático de moras, múltiples pasarelas de pago y persistencia intercambiable entre memoria local y **Supabase (PostgreSQL)**.

## Principios SOLID Aplicados

| Principio | Implementación en el Proyecto |
| :--- | :--- |
| **S — Single Responsibility** | `ContratoAlquiler` gestiona únicamente reglas de dominio; `CobrosController` traduce HTTP; `ServicioCobros` orquesta el caso de uso. |
| **O — Open/Closed** | Nuevos métodos de pago (`PagoEfectivo`, `PagoTransferencia`, `PagoTarjeta`) extienden `MetodoPago` sin modificar `ServicioCobros`. |
| **L — Liskov Substitution** | Todas las subclases de `MetodoPago` y `RepositorioContratos` respetan el mismo contrato de entrada/salida y pueden sustituirse sin errores. |
| **I — Interface Segregation** | Contratos desacoplados por capacidad (`RepositorioContratos` y `NotificadorInquilino`) en lugar de una interfaz monolítica. |
| **D — Dependency Inversion** | El dominio depende de abstracciones, permitiendo alternar entre `MemoriaContratoRepo` y `SupabaseContratoRepo` mediante inyección de dependencias. |

## Estructura del Proyecto

```text
src/
├── domain/           # Entidades y contratos puros de negocio
├── factories/        # Instanciación desacoplada de métodos de pago
├── http/             # Controladores REST (Express)
├── infrastructure/   # Adaptadores externos (Supabase, Memoria, Notificadores)
├── interfaces/       # Contratos abstractos (Repositorios y Notificadores)
├── payments/         # Estrategias de cobro extensibles
├── services/         # Casos de uso de la aplicación
└── server.js         # Punto de entrada e inyección de dependencias
tests/                # Pruebas unitarias nativas con node:test 
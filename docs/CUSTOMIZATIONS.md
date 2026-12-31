# Customizations di volto-io-comune-v2

Indice delle customization in `src/customizations`, tutte verso `design-comuni-plone-theme`. Verificate per la migrazione a Volto 19 (dicembre 2026): i 4 file originali sono identici in dcpt 12.19.4 e nel ramo `13.x` (commit `80802d1c9`, Volto 19.7.0), quindi non è stato necessario alcun riallineamento del codice. Ogni file ha in testa un header `CUSTOMIZATION` con l'URL dell'originale su design-comuni-plone-theme e le modifiche introdotte.

| File | Modifiche |
|---|---|
| `helpers/FormValidation/FormValidationHelpers.js` | eliminata la validazione nei campi "canale fisico", "canale digitale" e "link al canale" |
| `components/ItaliaTheme/View/PersonaView/PersonaContatti.jsx` | validazione per evitare errori con contatti non validi o vuoti; usa `ContactsCardPerson` al posto di `ContactsCard` (v3); supporta entrambi i formati di `contact_info` di `design.plone.ctgeneric` (lista di liste fino alla 1.0.7, lista semplice dalla 1.0.8) |
| `components/ItaliaTheme/View/UOView/UOContacts.jsx` | aggiunta una sezione per mostrare telefono, fax, email, web e pec |
| `components/ItaliaTheme/Blocks/Listing/MapTemplate.jsx` | aggiunto link esterno in `onMarkerClick` se è presente il parametro "web" nel CT Luogo — **nota:** rer-theme sovrascrive ulteriormente questo stesso file con filtri per categoria e un popup di dettaglio; quando rer-theme è installato è la sua versione ad essere effettivamente attiva (vedi `rer-theme/docs/CUSTOMIZATIONS.md`) |

## Compatibilità con Volto 17 e Volto 19

Lo stesso codice supporta Volto 17 / dcpt 12.x e Volto 19 / dcpt 13.x: non usare API disponibili solo in una delle due versioni.

Verifiche fatte sui componenti dell'addon con i sorgenti di dcpt 12.19.4 (React 17) e 13.x (React 18), con rendering lato server e hydration in Chrome su contenuti simulati. Volto era sostituito in gran parte da stub: **restano da fare la build completa e la prova con un backend reale.**

Accorgimenti da mantenere:

- `CardText` di design-react-kit genera un `<p>`: se contiene elementi di blocco usare `tag="div"`, altrimenti con React 18 l'hydration fallisce.
- `ServizioTempiScadenze` di dcpt si aspetta `moment` come funzione: importarlo direttamente, non con `injectLazyLibs`, che passa il modulo.

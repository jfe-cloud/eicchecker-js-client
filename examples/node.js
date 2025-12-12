import { validateEIC } from "eicchecker-js-client";

const result = await validateEIC("12X-0000000002-J", "YOUR_API_KEY");

console.log(result);
// → { valid: true, name: "Acqua Gas Elettricità SA Chiasso", city: "Chiasso" }


export async function validateEIC(code, apiKey) {
  const resp = await fetch("https://api.eicchecker.ch/v1/validate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ code }),
  });
  return resp.json();
}


export async function validateEIC(code, apiKey) {
  const resp = await fetch("https://eicchecker.ch/api/v1/validate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ code }),
  });
  return resp.json();
}


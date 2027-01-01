// Shared API helper for JENCHE AI MULTI STUDIO.
async function jencheCreateGeneration({studio, tool, prompt, style="Professional", output_format="Standard"}) {
  const base = window.JENCHE_CONFIG?.API_BASE_URL;
  if (!base) throw new Error("Backend URL is not configured.");
  const response = await fetch(`${base}/api/generations`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({studio, tool, prompt, style, output_format})
  });
  const data = await response.json().catch(()=>({}));
  if (!response.ok) throw new Error(data.detail || `Request failed (${response.status})`);
  return data;
}

const API_BASE = "https://agente-aderencia-backend.onrender.com";
const statusEl = document.getElementById("status");
const saidaEl = document.getElementById("saida");

document.getElementById("limparBtn").addEventListener("click", () => {
  for (const id of ["candidato","vaga","descricao","relato"]) {
    document.getElementById(id).value = "";
  }
  document.getElementById("insights").checked = false;
  saidaEl.textContent = "";
  statusEl.textContent = "Pronto para analisar.";
});

document.getElementById("analisarBtn").addEventListener("click", async () => {
  const btn = document.getElementById("analisarBtn");
  btn.disabled = true;
  statusEl.textContent = "Processando…";
  saidaEl.textContent = "";

  const payload = {
    candidato: document.getElementById("candidato").value.trim(),
    vaga: document.getElementById("vaga").value.trim(),
    descricao_vaga: document.getElementById("descricao").value.trim(),
    relato: document.getElementById("relato").value.trim(),
    pedir_insights: document.getElementById("insights").checked
  };

  try {
    const resp = await fetch(`${API_BASE}/api/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!resp.ok) {
      const err = await resp.json().catch(() => ({}));
      throw new Error(err.detail || `HTTP ${resp.status}`);
    }
    const data = await resp.json();
    saidaEl.textContent = data.output || "";
    statusEl.textContent = "Concluído ✅";
  } catch (err) {
    statusEl.textContent = "Erro ❌";
    saidaEl.textContent = String(err);
  } finally {
    btn.disabled = false;
  }
});

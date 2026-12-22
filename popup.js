const rulesetId = "ads";
const statusText = document.getElementById("status");
const statusDot = document.getElementById("status-dot");
const toggleButton = document.getElementById("toggle");
const errorText = document.getElementById("error");

function getRulesApi() {
  const api = globalThis.chrome?.declarativeNetRequest
    ?? globalThis.browser?.declarativeNetRequest;

  if (!api || typeof api.getEnabledRulesets !== "function") {
    throw new Error(
      "The rules API is unavailable. Reload the extension from chrome://extensions, then open its popup from the toolbar."
    );
  }

  return api;
}

function showError(error) {
  errorText.textContent = `Could not update blocking: ${error.message || String(error)}`;
  errorText.hidden = false;
}

function render(enabled) {
  statusText.textContent = enabled ? "Protection is on" : "Protection is off";
  statusDot.className = `status-dot ${enabled ? "on" : "off"}`;
  toggleButton.textContent = enabled ? "Turn off" : "Turn on";
  toggleButton.setAttribute("aria-pressed", String(enabled));
  toggleButton.disabled = false;
  errorText.hidden = true;
}

async function loadStatus() {
  try {
    const api = getRulesApi();
    const enabledRulesets = await api.getEnabledRulesets();
    render(enabledRulesets.includes(rulesetId));
  } catch (error) {
    statusText.textContent = "Extension API unavailable";
    toggleButton.textContent = "Unavailable";
    toggleButton.disabled = true;
    showError(error);
  }
}

toggleButton.addEventListener("click", async () => {
  toggleButton.disabled = true;
  errorText.hidden = true;

  try {
    const api = getRulesApi();
    const enabledRulesets = await api.getEnabledRulesets();
    const isEnabled = enabledRulesets.includes(rulesetId);

    await api.updateEnabledRulesets({
      [isEnabled ? "disableRulesetIds" : "enableRulesetIds"]: [rulesetId]
    });

    render(!isEnabled);
  } catch (error) {
    toggleButton.disabled = false;
    showError(error);
  }
});

loadStatus();

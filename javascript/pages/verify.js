import { initPage } from "../shared/shared.js";
import { initLanguage, setLanguage, t, updateTranslations } from "../shared/i18n.js";

initPage();

const params = new URLSearchParams(window.location.search);
const token = params.get("token");
const status = document.getElementById("status");

const postVerifyEmail = async (token) => {
    return fetch(
        "https://unternehmer-zwilling.smartfactorylab.ch/auth/verify",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ token }),
        }
    );
}

const verifyEmail = async () => {
    if (!token) {
        status.textContent = t("Verifikationstoken fehlt");
    } else {
        try {
            const response = await postVerifyEmail(token)
            if (!response.ok) {
                throw new Error(await response.text());
            }
            status.textContent = t("✅ Account wurde erfolgreich verifiziert!");
        } catch (err) {
            console.error(err);
            status.textContent = t("❌ Verifizierung fehlgeschlagen");
        }
    }
}

await verifyEmail()
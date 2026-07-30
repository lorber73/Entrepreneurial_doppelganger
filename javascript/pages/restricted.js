import { initPage, getUserMe, isLoggedIn, redirectToLogin } from "../shared/shared.js";
import { t, updateTranslations } from "../shared/i18n.js";

initPage();

if (!isLoggedIn()) {
    redirectToLogin()
}

const user = await getUserMe()

if (user == null) {
    redirectToLogin()
} else {
    const helloText = document.getElementById("modalTitle");
    helloText.textContent = t("welcome.user", { name: `${user.firstname} ${user.lastname}` });
    updateTranslations()
}

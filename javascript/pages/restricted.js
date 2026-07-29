import { initPage, getUserMe, isLoggedIn } from "../shared/shared.js";
import { t, updateTranslations } from "../shared/i18n.js";

initPage();

const redirectToLogin = () => {
    window.location.href = "/login/";
    console.log("User is not logged in or login expired, redirecting to login page.")
}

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

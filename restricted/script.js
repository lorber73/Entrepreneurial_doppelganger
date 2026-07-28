import { getUserMe, isLoggedIn } from "../javascript/shared.js";
import { initLanguage, setLanguage, t, updateTranslations } from "../javascript/i18n.js";

initLanguage()

const redirectToLogin = () => {
    window.location.href = "/login/";
    console.log("User is not logged in or login expired, redirecting to login page.")
}

if (!isLoggedIn()){
    redirectToLogin()
}

const user = await getUserMe()

if (user == null){
    redirectToLogin()
} else {
    const helloText = document.getElementById("modalTitle");
    helloText.textContent = t("welcome.user", {name: `${user.firstname} ${user.lastname}`});
    updateTranslations()
}

function setLang(lang){
  const r=document.documentElement;r.setAttribute('lang',lang);
  document.querySelectorAll('.langtog button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.lang===lang?'true':'false'));
  console.log(lang)
  setLanguage(lang)
}

document.querySelectorAll('.langtog button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
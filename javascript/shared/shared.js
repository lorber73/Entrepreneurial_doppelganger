import { initLanguage, setLanguage} from "../shared/i18n.js";

export const initPage = () => {
    initLanguage()

    const setLang = (lang) =>{
        const r=document.documentElement;r.setAttribute('lang',lang);
        document.querySelectorAll('.langtog button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.lang===lang?'true':'false'));
        console.log(lang)
        setLanguage(lang)
    }

    document.querySelectorAll('.langtog button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
}

export const isLoggedIn = () => {
    return document.cookie.includes("token=");
}

export const getUserMe = async () => {
    try {
        const token = document.cookie
            .split("; ")
            .find(row => row.startsWith("token="))
            ?.split("=")[1];
        if (!token) {
            return null;
        }
        const res = await fetch("https://unternehmer-zwilling.smartfactorylab.ch/users/me", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });
        if (!res.ok) {
            return null;
        }
        return await res.json();
    } catch (e) {
        return null;
    }
};

export const onStartInterviewClicked = () => {
    if (isLoggedIn()) {
        window.location.href = "/chat/";
    } else {
        openForm()
    }
}

const modal = document.getElementById('formModal');

export const openForm = () => {
    formView.style.display = 'block';
    successView.classList.remove('show');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => document.getElementById('firstname').focus(), 50);
}

export const redirectToLogin = () => {
    const current = encodeURIComponent(window.location.pathname + window.location.search);
    window.location.href = `/login/?redirect=${current}`;
    console.log("User is not logged in or login expired, redirecting to login page.")
}

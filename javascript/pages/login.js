import { initPage } from "../shared/shared.js";

initPage();
const params = new URLSearchParams(window.location.search);
const redirect = params.get("redirect") || "/";

const onSubmit = async (e) => {
    console.log("inonsubmit")
    e.preventDefault();
    const form = e.target;
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    const body = new URLSearchParams();
    body.append("username", form.email.value)
    body.append("password", form.password.value)
    const res = await fetch("https://unternehmer-zwilling.smartfactorylab.ch/auth/jwt/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body,
    });
    const data = await res.json();
    document.cookie = `token=${data.access_token}; path=/; secure; samesite=strict`;
    window.location.href = redirect;
}

document.getElementById("loginForm").addEventListener("submit", onSubmit);

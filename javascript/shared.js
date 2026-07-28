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

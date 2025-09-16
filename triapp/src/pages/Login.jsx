import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Login() {
  const { t, i18n } = useTranslation();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = t("login.badEmail");
    if (pwd.length !== 8) e.pwd = t("login.badPwd");
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(e) {
    e.preventDefault();
    if (validate()) nav("/home");
  }

  return (
    <div style={{
      minHeight:"100vh", display:"grid", placeItems:"center",
      background:"linear-gradient(120deg,#0ea5e9,#22d3ee)"
    }}>
      <form onSubmit={onSubmit} style={{
        width:340, padding:24, borderRadius:16, background:"#fff",
        boxShadow:"0 10px 30px rgba(0,0,0,.15)"
      }}>
        <h1 style={{marginBottom:16}}>{t("login.title")}</h1>

        <label>{t("login.email")}</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"
               style={{width:"100%", padding:10, margin:"6px 0 12px", borderRadius:8, border:"1px solid #ddd"}}/>
        {errors.email && <div style={{color:"#b91c1c"}}>{errors.email}</div>}

        <label>{t("login.password")}</label>
        <input type="password" value={pwd} onChange={e=>setPwd(e.target.value)} placeholder="********"
               style={{width:"100%", padding:10, margin:"6px 0 8px", borderRadius:8, border:"1px solid #ddd"}}/>
        <small>{t("login.hint")}</small>
        {errors.pwd && <div style={{color:"#b91c1c"}}>{errors.pwd}</div>}

        <div style={{display:"flex", gap:8, marginTop:16}}>
          <button type="submit" style={{flex:1, padding:10, border:0, borderRadius:8, background:"#0284c7", color:"#fff"}}>
            {t("login.enter")}
          </button>
          <select onChange={e=>i18n.changeLanguage(e.target.value)} defaultValue={i18n.language}
                  style={{padding:10, borderRadius:8}}>
            <option value="es">ES</option>
            <option value="en">EN</option>
          </select>
        </div>
      </form>
    </div>
  );
}

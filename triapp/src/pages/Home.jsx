import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { getUser, getHomeFeed } from "../services/mockApi";
import UserHeader from "../components/UserHeader";
import SportCard from "../components/SportCard";
import Modal from "../components/Modal";

export default function Home() {
  const { t } = useTranslation();
  const [user, setUser] = useState(null);
  const [feed, setFeed] = useState({run:[],swim:[],bike:[]});
  const [selected, setSelected] = useState(null);

  useEffect(()=>{ setUser(getUser()); setFeed(getHomeFeed()); },[]);

  const blocks = [
    { key:"run",  title: t("home.run")  },
    { key:"swim", title: t("home.swim") },
    { key:"bike", title: t("home.bike") }
  ];

  return (
    <main style={{maxWidth:1080, margin:"40px auto", padding:"0 16px"}}>
      {user && <UserHeader user={user} />}

      {blocks.map(b => (
        <section key={b.key} style={{marginBottom:24}}>
          <h3 style={{margin:"12px 0"}}>{b.title}</h3>
          <div style={{
            display:"grid",
            gridTemplateColumns:"repeat(5, 1fr)", // fijo (no responsive especial)
            gap:14
          }}>
            {feed[b.key].map(it => (
              <SportCard key={it.id} item={it} onClick={setSelected}/>
            ))}
          </div>
        </section>
      ))}

      <Modal open={!!selected} onClose={()=>setSelected(null)}>
        {selected && (
          <div>
            <img src={selected.image} alt="" style={{width:"100%", height:360, objectFit:"cover"}}/>
            <div style={{padding:16}}>
              <h2 style={{marginTop:0}}>{selected.sport.toUpperCase()}</h2>
              <p>🏁 {selected.distanceKm} km · ⏱ {selected.duration} · 📍 {selected.city}</p>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}

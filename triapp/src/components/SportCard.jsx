export default function SportCard({ item, onClick }) {
  return (
    <article onClick={()=>onClick(item)} style={{
      cursor:"pointer", background:"#fff", borderRadius:12, overflow:"hidden",
      boxShadow:"0 6px 16px rgba(0,0,0,.08)"
    }}>
      <img src={item.image} alt={item.sport} style={{width:"100%", height:150, objectFit:"cover"}}/>
      <div style={{padding:12}}>
        <h4 style={{margin:"0 0 6px"}}>{item.sport.toUpperCase()}</h4>
        <div>🏁 {item.distanceKm} km</div>
        <div>⏱ {item.duration}</div>
        <div>📍 {item.city}</div>
      </div>
    </article>
  );
}

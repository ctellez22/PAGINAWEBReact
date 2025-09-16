export default function UserHeader({ user }) {
  return (
    <header style={{display:"flex", gap:16, alignItems:"center", marginBottom:24}}>
      <img src={user.avatar} alt="avatar" width="72" height="72" style={{borderRadius:"50%"}}/>
      <div>
        <h2 style={{margin:0}}>{user.fullName}</h2>
        <div style={{opacity:.8, display:"flex", gap:16, fontSize:14}}>
          <span>🏃 {user.bestRun}</span>
          <span>🏊 {user.bestSwim}</span>
          <span>🚴 {user.bestBike}</span>
        </div>
      </div>
    </header>
  );
}

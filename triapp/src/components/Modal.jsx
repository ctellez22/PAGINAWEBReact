export default function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position:"fixed", inset:0, background:"rgba(0,0,0,.45)",
      display:"grid", placeItems:"center", padding:20, zIndex:50
    }}>
      <div onClick={e=>e.stopPropagation()} style={{
        width:"min(700px, 92vw)", background:"#fff", borderRadius:16, overflow:"hidden"
      }}>
        {children}
      </div>
    </div>
  );
}

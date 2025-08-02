import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div style={{ padding: "10px", background: "#eee" }}>
      <Link to="/">Home</Link> | <Link to="/stats">Stats</Link>
    </div>
  );
}

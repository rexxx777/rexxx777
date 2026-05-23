import { T } from "../data/tokens";

export default function Label({ children }) {
  return (
    <div style={{
      fontSize: 10.5, fontWeight: 700, letterSpacing: "0.12em",
      textTransform: "uppercase", color: T.hint,
      marginBottom: 16, paddingLeft: 2,
    }}>
      {children}
    </div>
  );
}

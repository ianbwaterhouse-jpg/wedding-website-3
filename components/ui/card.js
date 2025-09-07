
export function Card({ children }) {
  return <div className="rounded-xl shadow-md p-6 bg-white">{children}</div>;
}

export function CardContent({ children }) {
  return <div className="text-base">{children}</div>;
}

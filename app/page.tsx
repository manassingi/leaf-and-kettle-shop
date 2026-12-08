import { products } from "@/lib/products.mjs";

export default function Home() {
  return (
    <>
      <h1>Loose-leaf tea, delivered fresh</h1>
      <p>Four small-batch teas from Assam, Darjeeling and the Nilgiris.</p>
      <div className="grid">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <b>{p.name}</b>
            <span>{p.note}</span>
            <p>₹{p.price} per 100 g</p>
            <a className="btn" href={`/checkout?item=${p.id}`}>Buy</a>
          </div>
        ))}
      </div>
    </>
  );
}

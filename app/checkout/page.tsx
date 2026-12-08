export default async function Checkout({ searchParams }: { searchParams: Promise<{ item?: string }> }) {
  const { item } = await searchParams;
  return (
    <>
      <h1>Checkout</h1>
      <p>You are buying: {item ?? "nothing yet"}.</p>
      <form action="/api/checkout" method="post">
        <input type="hidden" name="item" value={item ?? ""} />
        <button className="btn" type="submit">Pay with card</button>
      </form>
    </>
  );
}

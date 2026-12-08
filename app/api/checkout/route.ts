import Stripe from "stripe";

export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return Response.json({ error: "Payments are not set up yet." }, { status: 503 });
  const stripe = new Stripe(key);
  const form = await req.formData();
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price: String(form.get("item")), quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/dashboard`,
    cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/`,
  });
  return Response.redirect(session.url!, 303);
}

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Stripe from "stripe";

dotenv.config();

const app = express();
app.use(cors({ origin: "http://localhost:5173" })); // Vite per defecte
app.use(express.json());

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-01-27" // si Stripe canvia, pots eliminar-ho i deixar el default
});

app.get("/health", (req, res) => res.json({ ok: true }));

// --- STRIPE: crear PaymentIntent ---
app.post("/api/stripe/create-payment-intent", async (req, res) => {
  try {
    const { amount, currency } = req.body;

    // amount en cèntims: 49.99 EUR -> 4999
    const amountInMinor = Math.round(Number(amount) * 100);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInMinor,
      currency,
      automatic_payment_methods: { enabled: true },
      metadata: { source: "react-demo" },
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "No s'ha pogut crear el PaymentIntent" });
  }
});

// --- PAYPAL (SANDBOX) helpers ---
const PAYPAL_BASE = "https://api-m.sandbox.paypal.com";

async function paypalAccessToken() {
  const auth = Buffer.from(
    `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
  ).toString("base64");

  const r = await fetch(`${PAYPAL_BASE}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      "Authorization": `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  const data = await r.json();
  if (!r.ok) {
    console.error("PayPal token error:", data);
    throw new Error("No s'ha pogut obtenir el token de PayPal");
  }
  return data.access_token;
}

// Crear ordre
app.post("/api/paypal/create-order", async (req, res) => {
  try {
    const { amount, currency } = req.body;
    const accessToken = await paypalAccessToken();

    const r = await fetch(`${PAYPAL_BASE}/v2/checkout/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [
          {
            amount: {
              currency_code: currency,
              value: String(amount),
            },
            description: "Compra demo React",
          },
        ],
      }),
    });

    const data = await r.json();
    if (!r.ok) {
      console.error("PayPal create-order error:", data);
      return res.status(500).json({ error: "No s'ha pogut crear l'ordre PayPal" });
    }

    res.json({ orderID: data.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error intern PayPal" });
  }
});

// Capturar ordre
app.post("/api/paypal/capture-order", async (req, res) => {
  try {
    const { orderID } = req.body;
    const accessToken = await paypalAccessToken();

    const r = await fetch(`${PAYPAL_BASE}/v2/checkout/orders/${orderID}/capture`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken}`,
      },
    });

    const data = await r.json();
    if (!r.ok) {
      console.error("PayPal capture error:", data);
      return res.status(500).json({ error: "No s'ha pogut capturar l'ordre PayPal" });
    }

    res.json({ details: data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error intern capturant ordre PayPal" });
  }
});

const port = process.env.PORT || 4242;
app.listen(port, () => console.log(`Servidor escoltant a http://localhost:${port}`));

import StripeCheckout from "./components/StripeCheckout";
import PayPalCheckout from "./components/PayPalCheckout";

export default function App() {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
  const amount = 49.99;
  const currency = "EUR";

  return (
    <div style={{ fontFamily: "system-ui", padding: 24 }}>
      <h1>Demo de pagaments (Stripe + PayPal)</h1>
      <p>Aquesta pantalla simula el checkout d'una botiga.</p>

      <div style={{ display: "flex", gap: 32, flexWrap: "wrap", marginTop: 24 }}>
        <div style={{ border: "1px solid #ddd", borderRadius: 10, padding: 16 }}>
          <StripeCheckout amount={amount} currency={currency} apiBaseUrl={apiBaseUrl} />
        </div>

        <div style={{ border: "1px solid #ddd", borderRadius: 10, padding: 16 }}>
          <PayPalCheckout amount={amount} currency={currency} apiBaseUrl={apiBaseUrl} />
        </div>
      </div>
    </div>
  );
}

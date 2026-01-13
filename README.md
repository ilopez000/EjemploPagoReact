# Projecte de Pagaments amb Stripe i PayPal

Aquest projecte és una demo completa d'integració de mètodes de pagament (Stripe i PayPal Sandbox) en una aplicació React amb backend Node/Express.

## Arquitectura

```
projecte-pagaments/
├── client/          # Frontend React amb Vite
│   ├── src/
│   │   ├── components/
│   │   │   ├── StripeCheckout.jsx
│   │   │   └── PayPalCheckout.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env         # Variables d'entorn del client
│   └── package.json
└── server/          # Backend Express
    ├── index.js     # Servidor amb endpoints Stripe i PayPal
    ├── .env         # Variables d'entorn del servidor (secrets)
    └── package.json
```

## Requisits previs

- **Node.js 18+** (per usar fetch natiu al backend)
- **npm** o **yarn**
- **Compte Stripe** en mode test amb claus `pk_test_...` i `sk_test_...`
- **Compte PayPal Developer** amb app Sandbox i comptes test (Business/Personal)

## Configuració inicial

### 1. Obtenir credencials de Stripe (Test Mode)

1. Crea un compte a [Stripe](https://stripe.com)
2. Activa el **mode test** (switch a la part superior dreta del dashboard)
3. Ves a **Developers > API Keys**
4. Copia:
   - **Publishable key** (comença per `pk_test_...`)
   - **Secret key** (comença per `sk_test_...`)

### 2. Obtenir credencials de PayPal Sandbox

1. Crea un compte a [PayPal Developer](https://developer.paypal.com)
2. Ves a **Dashboard > My Apps & Credentials**
3. Selecciona **Sandbox** (pestanya)
4. Crea una nova app o selecciona una existent
5. Copia:
   - **Client ID**
   - **Secret**
6. Ves a **Sandbox > Accounts** i crea o utilitza els comptes test:
   - **Business account** (per rebre pagaments)
   - **Personal account** (per fer pagaments)

### 3. Configurar variables d'entorn

#### Client: `client/.env`

```env
VITE_API_BASE_URL=http://localhost:4242
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxx
VITE_PAYPAL_CLIENT_ID=AbCDeF...
```

**IMPORTANT:** Substitueix les claus `pk_test_...` i el `Client ID` amb les teves credencials reals.

#### Servidor: `server/.env`

```env
PORT=4242

# Stripe (SECRETA)
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxx

# PayPal Sandbox (SECRETES)
PAYPAL_CLIENT_ID=AbCDeF...
PAYPAL_CLIENT_SECRET=EfgHiJ...

# Moneda i import de l'exemple
CURRENCY=EUR
AMOUNT=49.99
```

**IMPORTANT:** Substitueix `sk_test_...`, `PAYPAL_CLIENT_ID` i `PAYPAL_CLIENT_SECRET` amb les teves credencials reals.

**SEGURETAT:** Mai pugis els fitxers `.env` a Git. Ja estan afegits al `.gitignore`.

## Instal·lació

### Instal·lar dependències del servidor

```bash
cd server
npm install
```

### Instal·lar dependències del client

```bash
cd ../client
npm install
```

## Executar el projecte

### 1. Arrencar el servidor (backend)

```bash
cd server
npm run dev
```

El servidor s'executarà a `http://localhost:4242`

### 2. Arrencar el client (frontend)

En una altra terminal:

```bash
cd client
npm run dev
```

El client s'executarà a `http://localhost:5173`

### 3. Obrir el navegador

Ves a `http://localhost:5173` per veure la demo de pagaments.

## Provar els pagaments

### Stripe (Targeta de crèdit)

1. A la secció "Stripe (targeta)", omple el formulari amb:
   - **Número de targeta:** `4242 4242 4242 4242`
   - **Data d'expiració:** qualsevol data futura (ex: 12/34)
   - **CVC:** qualsevol 3 dígits (ex: 123)
2. Clica "Pagar amb Stripe"
3. Hauries de veure un missatge de confirmació amb l'ID del pagament

**Altres targetes de test:**
- `4000 0025 0000 3155` (requiere 3D Secure / SCA)
- `4000 0000 0000 9995` (targeta declinada)

Més targetes de test a: [Stripe Testing](https://stripe.com/docs/testing)

### PayPal (Sandbox)

1. A la secció "PayPal", clica el botó de PayPal
2. Inicia sessió amb el teu **compte Personal de Sandbox** (email i contrasenya del compte test)
3. Completa el flux de pagament
4. Aprova el pagament
5. Hauries de veure un missatge de confirmació amb l'ID de l'ordre

**IMPORTANT:** Has d'utilitzar els comptes de Sandbox que has creat a PayPal Developer, NO el teu compte real de PayPal.

## Endpoints de l'API (Backend)

### Health Check
- **GET** `/health`
- Retorna: `{ ok: true }`

### Stripe

#### Crear PaymentIntent
- **POST** `/api/stripe/create-payment-intent`
- Body: `{ amount: 49.99, currency: "EUR" }`
- Retorna: `{ clientSecret: "pi_xxx_secret_xxx" }`

### PayPal

#### Crear ordre
- **POST** `/api/paypal/create-order`
- Body: `{ amount: 49.99, currency: "EUR" }`
- Retorna: `{ orderID: "xxx" }`

#### Capturar ordre
- **POST** `/api/paypal/capture-order`
- Body: `{ orderID: "xxx" }`
- Retorna: `{ details: {...} }`

## Components React

### StripeCheckout.jsx

Component que mostra el formulari de pagament de Stripe amb `CardElement`. Gestiona:
- Creació del PaymentIntent al servidor
- Confirmació del pagament amb Stripe Elements
- Mostrar missatges d'error o confirmació

### PayPalCheckout.jsx

Component que mostra els botons de PayPal. Gestiona:
- Creació de l'ordre al servidor
- Aprovació del pagament per part de l'usuari
- Captura de l'ordre al servidor
- Mostrar missatges d'error o confirmació

## Llista de comprovació (troubleshooting)

Si alguna cosa no funciona, comprova:

- **Ports:** El client apunta a `VITE_API_BASE_URL=http://localhost:4242` i el servidor escolta al port 4242
- **CORS:** Al servidor, l'origin coincideix amb el del client (`http://localhost:5173`)
- **Claus Stripe:** Tens `pk_test_...` al client i `sk_test_...` al servidor (no al revés!)
- **PayPal:** Estàs usant el Client ID de **Sandbox** (no Live) i l'API base `api-m.sandbox.paypal.com`
- **Node 18+:** Si `fetch` no existeix, actualitza Node.js
- **Variables d'entorn:** Els fitxers `.env` existeixen i tenen les claus correctes
- **Dependències:** Has executat `npm install` tant al client com al servidor

## Bones pràctiques per a producció

Aquesta demo és per a desenvolupament i proves. Per a producció:

1. **Implementa Webhooks** (Stripe i PayPal) per validar pagaments de forma fiable
2. **No confiïs en imports del client:** Calcula l'import al servidor segons el carretó real
3. **Usa HTTPS** i gestiona secrets amb variables d'entorn del servidor
4. **Registra intents i errors** (logs) i guarda l'ID del pagament a la base de dades
5. **Mostra estats clars** a la UI (loading, errors, confirmació)
6. **Testa errors:** Targetes declinades, sessions expirades, etc.

## Tecnologies utilitzades

- **Frontend:**
  - React 19.2.0
  - Vite 7.2.4
  - @stripe/stripe-js + @stripe/react-stripe-js
  - @paypal/react-paypal-js

- **Backend:**
  - Node.js 18+
  - Express 5.2.1
  - Stripe SDK 20.1.2
  - PayPal REST API (fetch)

## Bibliografia

- [Stripe Docs: Payment Intents](https://stripe.com/docs/payments/payment-intents)
- [Stripe.js / React Stripe.js](https://stripe.com/docs/stripe-js/react)
- [PayPal Developer Docs](https://developer.paypal.com/docs/api/overview/)
- [PayPal Orders API v2](https://developer.paypal.com/docs/api/orders/v2/)
- [@paypal/react-paypal-js](https://www.npmjs.com/package/@paypal/react-paypal-js)

## Autor

Ignacio López-Aylagas, 13/01/2026

## Llicència

Aquest projecte és per a ús educatiu.

# Instruccions de Configuració - Projecte de Pagaments

Aquest document proporciona instruccions detallades pas a pas per configurar les credencials de Stripe i PayPal per al projecte.

## 📋 Índex

1. [Configuració de Stripe (Mode Test)](#1-configuració-de-stripe-mode-test)
2. [Configuració de PayPal Sandbox](#2-configuració-de-paypal-sandbox)
3. [Configuració de Variables d'Entorn](#3-configuració-de-variables-dentorn)
4. [Verificació de la Configuració](#4-verificació-de-la-configuració)

---

## 1. Configuració de Stripe (Mode Test)

### Pas 1.1: Crear compte Stripe

1. Ves a [https://stripe.com](https://stripe.com)
2. Clica "Start now" o "Sign in"
3. Registra't amb el teu email
4. Completa el procés de verificació del correu electrònic

### Pas 1.2: Activar Mode Test

1. Inicia sessió al Dashboard de Stripe
2. A la part superior dreta, assegura't que el switch diu **"Test mode"** (no "Live mode")
3. Si diu "Live mode", clica el switch per canviar a "Test mode"

### Pas 1.3: Obtenir les Claus d'API

1. Al menú lateral, ves a **Developers** > **API Keys**
2. Veuràs dues claus:
   - **Publishable key** (comença per `pk_test_...`)
     - Aquesta clau és pública i s'usa al frontend
     - Copia-la i guarda-la per després
   - **Secret key** (comença per `sk_test_...`)
     - Aquesta clau és secreta i s'usa al backend
     - Clica "Reveal test key" per veure-la
     - Copia-la i guarda-la per després

**IMPORTANT:**
- Les claus de test començan per `pk_test_` i `sk_test_`
- Les claus de producció començan per `pk_live_` i `sk_live_`
- Només utilitza les claus de **test** per a aquest projecte

### Pas 1.4: Targetes de Test

Per provar pagaments, Stripe proporciona targetes de test. Les més útils són:

- **Pagament exitós:** `4242 4242 4242 4242`
- **Requereix autenticació (3D Secure):** `4000 0025 0000 3155`
- **Targeta declinada:** `4000 0000 0000 9995`
- **Saldo insuficient:** `4000 0000 0000 9995`

**Per a qualsevol targeta de test:**
- Data d'expiració: qualsevol data futura (ex: 12/34)
- CVC: qualsevol 3 dígits (ex: 123)
- Codi postal: qualsevol 5 dígits

---

## 2. Configuració de PayPal Sandbox

### Pas 2.1: Crear Compte PayPal Developer

1. Ves a [https://developer.paypal.com](https://developer.paypal.com)
2. Clica "Log in to Dashboard"
3. Si no tens compte, registra't amb el teu email de PayPal
4. Si ja tens un compte PayPal personal, pots utilitzar-lo

### Pas 2.2: Crear una App Sandbox

1. Al Dashboard, ves a **My Apps & Credentials**
2. Assegura't que estàs a la pestanya **Sandbox** (no "Live")
3. A la secció "REST API apps", clica **Create App**
4. Omple el formulari:
   - **App Name:** "projecte-pagaments-demo" (o el nom que prefereixis)
   - **App Type:** Merchant
5. Clica **Create App**

### Pas 2.3: Obtenir Credencials

Un cop creada l'app, veuràs:

1. **Client ID**
   - Copia aquest valor (comença per `A...`)
   - S'utilitzarà tant al client com al servidor

2. **Secret**
   - Clica "Show" per revelar-lo
   - Copia aquest valor
   - **IMPORTANT:** Aquest és secret i només s'usa al servidor

### Pas 2.4: Crear Comptes de Test (Sandbox)

PayPal crea automàticament dos comptes de test, però pots crear-ne més:

1. Al Dashboard, ves a **Sandbox** > **Accounts**
2. Veuràs dos comptes per defecte:
   - **Business** (Merchant): Rep els pagaments
   - **Personal** (Buyer): Fa els pagaments

3. Per veure les credencials d'un compte:
   - Clica els tres punts (...) al costat del compte
   - Selecciona "View/Edit Account"
   - Veuràs l'email i la contrasenya

4. **Anota les credencials del compte Personal:**
   - Email: (ex: `sb-xxxxx@personal.example.com`)
   - Contrasenya: (la que apareix al modal)
   - Utilitzaràs aquestes credencials per fer login durant el flux de pagament

**IMPORTANT:**
- Els comptes Sandbox NO són comptes reals de PayPal
- Només funcionen a l'entorn Sandbox
- NO utilitzis el teu compte real de PayPal per provar

---

## 3. Configuració de Variables d'Entorn

### Pas 3.1: Configurar el Servidor

1. Copia el fitxer d'exemple:
   ```bash
   cd server
   cp .env.example .env
   ```

2. Obre `server/.env` amb un editor de text

3. Substitueix els valors:
   ```env
   PORT=4242

   # Stripe (SECRETA)
   STRIPE_SECRET_KEY=your_stripe_secret_key_here

   # PayPal Sandbox (SECRETES)
   PAYPAL_CLIENT_ID=your_paypal_client_id_here
   PAYPAL_CLIENT_SECRET=your_paypal_client_secret_here

   # Moneda i import de l'exemple
   CURRENCY=EUR
   AMOUNT=49.99
   ```

   - Substitueix `your_stripe_secret_key_here` amb la teva **Secret Key** de Stripe (comença per `sk_test_`)
   - Substitueix els valors de PayPal amb el **Client ID** i **Secret** de la teva app

### Pas 3.2: Configurar el Client

1. Copia el fitxer d'exemple:
   ```bash
   cd ../client
   cp .env.example .env
   ```

2. Obre `client/.env` amb un editor de text

3. Substitueix els valors:
   ```env
   VITE_API_BASE_URL=http://localhost:4242
   VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here
   VITE_PAYPAL_CLIENT_ID=your_paypal_client_id_here
   ```

   - Substitueix `your_stripe_publishable_key_here` amb la teva **Publishable Key** de Stripe (comença per `pk_test_`)
   - Substitueix el **PAYPAL_CLIENT_ID** amb el mateix Client ID que has posat al servidor

**IMPORTANT:**
- Els fitxers `.env` estan al `.gitignore` i NO es pugen a Git
- No comparteixis mai les claus secretes (`sk_test_` o `PAYPAL_CLIENT_SECRET`)

---

## 4. Verificació de la Configuració

### Pas 4.1: Verificar Fitxers .env

Comprova que els fitxers `.env` existeixen i tenen valors correctes:

**Servidor (`server/.env`):**
```bash
cd server
cat .env  # Linux/Mac
type .env  # Windows
```

Hauries de veure:
- `STRIPE_SECRET_KEY` començant per `sk_test_`
- `PAYPAL_CLIENT_ID` i `PAYPAL_CLIENT_SECRET` amb valors reals

**Client (`client/.env`):**
```bash
cd client
cat .env  # Linux/Mac
type .env  # Windows
```

Hauries de veure:
- `VITE_STRIPE_PUBLISHABLE_KEY` començant per `pk_test_`
- `VITE_PAYPAL_CLIENT_ID` amb el mateix valor que al servidor

### Pas 4.2: Provar el Servidor

1. Arrenca el servidor:
   ```bash
   cd server
   npm run dev
   ```

2. En un altre terminal, prova l'endpoint de health:
   ```bash
   curl http://localhost:4242/health
   ```

   Hauries de veure: `{"ok":true}`

### Pas 4.3: Provar el Client

1. Arrenca el client:
   ```bash
   cd client
   npm run dev
   ```

2. Obre el navegador a `http://localhost:5173`

3. Hauries de veure la pàgina amb dos mètodes de pagament:
   - Stripe (amb un formulari de targeta)
   - PayPal (amb botons de PayPal)

### Pas 4.4: Provar un Pagament de Stripe

1. A la secció de Stripe, omple:
   - Número: `4242 4242 4242 4242`
   - Data: `12/34`
   - CVC: `123`

2. Clica "Pagar amb Stripe"

3. Hauries de veure un missatge verd amb l'ID del pagament

### Pas 4.5: Provar un Pagament de PayPal

1. A la secció de PayPal, clica el botó groc de PayPal

2. S'obrirà una finestra popup de PayPal

3. Inicia sessió amb les credencials del **compte Personal de Sandbox** que has anotat abans

4. Completa el pagament

5. Hauries de veure un missatge verd amb l'ID de l'ordre

---

## ✅ Checklist de Configuració

Abans de començar a desenvolupar, assegura't que:

- [ ] Tens un compte Stripe amb mode test activat
- [ ] Has copiat les claus `pk_test_` i `sk_test_` de Stripe
- [ ] Tens un compte PayPal Developer
- [ ] Has creat una app Sandbox a PayPal
- [ ] Has copiat el Client ID i Secret de PayPal
- [ ] Has anotat les credencials d'un compte Personal de Sandbox
- [ ] Has creat el fitxer `server/.env` amb les claus secretes
- [ ] Has creat el fitxer `client/.env` amb les claus públiques
- [ ] El servidor arrenca correctament a `http://localhost:4242`
- [ ] El client arrenca correctament a `http://localhost:5173`
- [ ] Pots fer un pagament de prova amb Stripe
- [ ] Pots fer un pagament de prova amb PayPal

---

## 🆘 Problemes Comuns

### Error: "Publishable key not set"
- Comprova que `VITE_STRIPE_PUBLISHABLE_KEY` està al fitxer `client/.env`
- Recorda que les variables de Vite han de començar per `VITE_`
- Reinicia el servidor de desenvolupament després de canviar `.env`

### Error: "Invalid API Key"
- Assegura't que la clau comença per `sk_test_` (servidor) o `pk_test_` (client)
- Verifica que has copiat la clau completa sense espais
- Comprova que estàs en mode test a Stripe

### PayPal no carrega els botons
- Verifica que `VITE_PAYPAL_CLIENT_ID` està al fitxer `client/.env`
- Comprova que el Client ID és el de l'entorn **Sandbox** (no Live)
- Revisa la consola del navegador per errors

### PayPal error: "Unable to authorize"
- Assegura't que estàs utilitzant un compte **Personal de Sandbox**
- NO utilitzis el teu compte real de PayPal
- Verifica que el compte té saldo (els comptes sandbox tenen saldo fictici il·limitat)

---

## 📚 Recursos Addicionals

- [Stripe Testing](https://stripe.com/docs/testing)
- [PayPal Sandbox Testing Guide](https://developer.paypal.com/tools/sandbox/accounts/)
- [React Stripe.js Docs](https://stripe.com/docs/stripe-js/react)
- [PayPal React SDK](https://paypal.github.io/react-paypal-js/)

---

**Data:** 13/01/2026
**Autor:** Ignacio López-Aylagas

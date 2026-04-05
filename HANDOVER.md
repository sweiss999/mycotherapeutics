# TENACEA Website — Handover Document

**Purpose:** Bring a new developer, reviewer, or AI assistant up to speed on the Mycotherapeutics / TENACEA web project. Last updated from the active implementation state.

---

## 1. Business context (read first)

| Item | Detail |
|------|--------|
| **Legal entity** | **Mycotherapeutics Inc.** — copyright and company name on the site footer. |
| **Consumer brand** | **TENACEA** — dietary supplement line (mushroom + botanical formulas). |
| **Founder (content)** | Dr. Stuart Weiss, MD — positioning is physician-formulated; **no on-camera video** per content strategy (voice/podcast-first). |
| **Domains** | Primary: `tenacea.com`. Preview deployments use `*.tenacea.pages.dev` (Cloudflare Pages). |

**Regulatory posture (non-negotiable):** This is a **dietary supplement** business under **DSHEA / FDA** structure/function rules. Customer-facing pages must **not** make disease claims (no cancer, treatment, cure, chemotherapy, etc.). Educational/science content must stay architecturally separate from “buy product” flows where required. Full rules live in **`.cursor/rules/regulatory-compliance.mdc`** — treat it as binding for any copy or UI you add.

---

## 2. Repository layout

```
Mycotherapeutics/
├── .cursor/rules/          # Persistent Cursor rules (FDA, products, science, safety, etc.)
├── HANDOVER.md             # This file
└── website/                # Next.js app — primary codebase
    ├── package.json        # tenacea-website
    ├── next.config.ts      # static export for Cloudflare Pages
    ├── public/             # Static assets (images, audio MP3s)
    ├── scripts/
    │   └── setup-tenacea-domain.ps1   # DNS + Pages custom domain helper (needs API token for DNS)
    ├── generate-audio.py   # Optional: regenerate neural TTS MP3s (Python + edge-tts)
    └── src/
        ├── app/            # App Router pages
        ├── components/     # Navbar, Footer, Cart, Translate, SpeakButton, ClientLayout
        └── lib/            # e.g. sunSoupPatent.ts (patent-base ingredient list)
```

---

## 3. Tech stack

| Layer | Choice |
|--------|--------|
| Framework | **Next.js 15** (App Router), **React 19** |
| Styling | **Tailwind CSS v4** (`globals.css` + `@theme`) |
| Output | **`output: "export"`** — static HTML/CSS/JS in `website/out/` |
| Images | `images.unoptimized: true` (required for static export) |
| Hosting | **Cloudflare Pages**, deploy folder: **`out`** |
| Payments | **Stripe** packages present; checkout was moved away from API routes because static export **cannot** host Next.js API routes in production as deployed. Use client-side Checkout or external backend if needed. |

**Local dev**

```bash
cd website
npm install
npm run dev
```

**Production build**

```bash
cd website
npm run build
```

Output: `website/out/`.

---

## 4. Deployment (Cloudflare Pages)

From `website/` after a successful build:

```bash
npx wrangler pages deploy out --project-name tenacea --branch main --commit-dirty=true
```

- **Project name:** `tenacea` (verify in Cloudflare dashboard if renamed).
- **Custom domain:** `tenacea.com` / `www` — DNS must point to Pages (CNAME to `tenacea.pages.dev`, proxied). See `scripts/setup-tenacea-domain.ps1` and Cloudflare DNS docs. Wrangler OAuth often **cannot** edit DNS; a **`CLOUDFLARE_API_TOKEN`** with Zone DNS Edit may be required for full automation.

Preview URLs (`https://<hash>.tenacea.pages.dev`) remain valid for testing alongside the custom domain.

---

## 5. Important product / content rules

### Sun’s Soup patent base (all SKUs)

Every TENACEA SKU is specified to include the **four** foundational botanicals from expired **US Patent #5437866** (Sun’s Soup), labeled **“Sun's Soup Herbal Foundation”** (alternate label: “Foundational Patent Base”):

1. Shiitake (*Lentinus edodes*)  
2. Mung Bean (*Phaseolus radiatus*)  
3. Hedyotis diffusa (Bai Hua She She Cao)  
4. Scutellaria barbata (Ban Zhi Lian)

**Source of truth:** `website/src/lib/sunSoupPatent.ts`.

**UI pattern:** Patent block appears first; product-specific actives follow. **TENACEA Forte** additional actives intentionally **omit** a second “Shiitake” line because Shiitake already appears in the foundation block with Latin name (avoid duplicate).

### Footer

- Copyright: **© {year} Mycotherapeutics Inc.** — do not change the legal entity name without explicit instruction.

### Testimonials

- Left as **placeholder/demo** content unless product owner replaces them.

### Social links

- Footer social links use `href="#"` until launch. **TODO comments** in `Footer.tsx` remind to add real URLs and verify `hello@tenacea.com`.

---

## 6. Major UI features

| Feature | Location / notes |
|--------|------------------|
| **Language** | `TranslateDropdown.tsx` — Google Translate widget; label syncs with cookie; English reset may reload page. |
| **Science audio** | `SpeakButton.tsx` — plays **pre-generated MP3s** under `public/audio/` (Microsoft Edge neural TTS via `generate-audio.py`), not browser speech. Files named like `elephant-en.mp3`, `molerat-es.mp3`, etc. |
| **Cart** | Client-side cart (`CartProvider`, `Cart.tsx`); Stripe server routes removed for static export compatibility. |
| **SEO metadata** | `src/app/layout.tsx` — `metadataBase` `https://tenacea.com`, Open Graph, canonical `/`. `ClientLayout.tsx` wraps interactive shell. |

---

## 7. Cursor rules (read before editing copy)

Files under **`.cursor/rules/`**:

- `regulatory-compliance.mdc` — **FDA / disease-claim prohibition**, education separation, disclaimers.  
- `project-overview.mdc`, `product-line.mdc`, `scientific-foundation.mdc`, `safety-framework.mdc`, `content-strategy.mdc`, `business-operations.mdc`, `expansion-tracks.mdc`

Any new marketing or product copy should stay aligned with these.

---

## 8. Known gaps / follow-ups

| Topic | Notes |
|--------|--------|
| **Stripe live checkout** | Needs architecture compatible with static hosting (e.g. Stripe Checkout Session created by a Worker or external API). |
| **Sitemap / robots** | Not committed; add if SEO requires. |
| **Email / social** | Replace `#` and confirm `hello@tenacea.com` before launch (TODOs in footer). |
| **DNS automation** | May require Cloudflare API token with DNS permissions. |
| **Supplement Facts** | Web copy is marketing; **legal review** recommended for label match vs. website. |

---

## 9. Quick checklist for a new session

1. Read **`.cursor/rules/regulatory-compliance.mdc`**.  
2. Open **`website/src/lib/sunSoupPatent.ts`** if touching ingredients.  
3. Run **`npm run build`** after substantive changes.  
4. Deploy with **`wrangler pages deploy`** as above.  
5. Never add **disease** or **drug** claims to shop/product pages.

---

*End of handover.*

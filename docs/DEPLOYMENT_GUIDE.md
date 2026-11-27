# TYNDALL — PRODUCTION DEPLOYMENT & OPERATIONS GUIDE

---

## 1. RUNTIME PREREQUISITES
* **Node.js:** `v20.0.0` or later (`v22.19.0` verified)
* **Package Manager:** `pnpm` (v9.0+ or v12.14+) or `npm`
* **Target Browsers:**
  - Google Chrome 113+ (WebGPU supported)
  - Microsoft Edge 113+ (WebGPU supported)
  - Firefox / Safari (WebGL 2 Fallback automatically engaged)

---

## 2. SECURITY HEADERS REQUIREMENT (SHAREDARRAYBUFFER / RAPIER WASM)
Because TYNDALL uses `@dimforge/rapier3d-compat` (WebAssembly physics), the serving HTTP server **MUST** provide Cross-Origin Isolation headers:
```http
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```
These headers are pre-configured in `vite.config.ts`.

---

## 3. LOCAL DEVELOPMENT & BUILD COMMANDS

### Running the Development Server
```powershell
pnpm install
pnpm dev
```
Access the client at `http://localhost:5173/`.

### Running Automated Test Suite
```powershell
pnpm test
```
Executes all 24 Vitest test suites (64 unit tests).

### Creating a Production Release Build
```powershell
pnpm build
```
Compiles TypeScript with zero emit errors and creates optimized minified assets in the `dist/` directory.

### Previewing the Production Release
```powershell
pnpm preview
```

---

## 4. DEPLOYMENT TARGETS

### Nginx Production Configuration
```nginx
server {
    listen 80;
    server_name tyndall.game;
    root /var/www/tyndall/dist;
    index index.html;

    location / {
        add_header Cross-Origin-Opener-Policy "same-origin";
        add_header Cross-Origin-Embedder-Policy "require-corp";
        try_files $uri $uri/ /index.html;
    }

    location ~* \.wasm$ {
        types { application/wasm wasm; }
        add_header Cross-Origin-Opener-Policy "same-origin";
        add_header Cross-Origin-Embedder-Policy "require-corp";
    }
}
```

### Static Hosting (Vercel / Cloudflare Pages / Netlify)
Include `_headers` or configuration:
```
/*
  Cross-Origin-Opener-Policy: same-origin
  Cross-Origin-Embedder-Policy: require-corp
```

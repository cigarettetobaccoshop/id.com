const fs = require('fs')
const path = require('path')

const requiredFiles = [
  'pages/index.js',
  'pages/products.js',
  'pages/contact.js',
  'pages/checkout.js',
  'pages/auth.js',
  'pages/auth/callback.js',
  'pages/login.js',
  'pages/admin/dashboard.js',
  'pages/api/admin/session.js',
  'pages/api/admin/orders.js',
  'pages/api/products.js',
  'pages/api/orders.js',
  'pages/api/health.js',
  'pages/_app.js',
  'lib/supabaseClient.js',
  'lib/supabaseAdminBrowser.js',
  'lib/admin/supabaseConfig.js',
  'middleware.ts',
  'styles/r2-global-entry.css',
  'styles/mobile-lock.css',
  'styles/r2-premium.css',
  'styles/catalog-modern.css',
  'styles/catalog-mobile-grid.css',
  'styles/r2-cross-page-theme-final.css',
  'styles/r2-home-reveal-safety-v56.css',
  'next.config.js',
  'vercel.json',
]

for (const file of requiredFiles) {
  const absolute = path.join(process.cwd(), file)
  if (!fs.existsSync(absolute)) throw new Error(`Missing required file: ${file}`)
}

const products = fs.readFileSync(path.join(process.cwd(), 'pages/products.js'), 'utf8')
const apiProducts = fs.readFileSync(path.join(process.cwd(), 'pages/api/products.js'), 'utf8')
const orders = fs.readFileSync(path.join(process.cwd(), 'pages/api/orders.js'), 'utf8')
const checkout = fs.readFileSync(path.join(process.cwd(), 'pages/checkout.js'), 'utf8')
const auth = fs.readFileSync(path.join(process.cwd(), 'pages/auth.js'), 'utf8')
const callback = fs.readFileSync(path.join(process.cwd(), 'pages/auth/callback.js'), 'utf8')
const health = fs.readFileSync(path.join(process.cwd(), 'pages/api/health.js'), 'utf8')
const adminLogin = fs.readFileSync(path.join(process.cwd(), 'pages/login.js'), 'utf8')
const adminDashboard = fs.readFileSync(path.join(process.cwd(), 'pages/admin/dashboard.js'), 'utf8')
const adminSession = fs.readFileSync(path.join(process.cwd(), 'pages/api/admin/session.js'), 'utf8')
const adminOrders = fs.readFileSync(path.join(process.cwd(), 'pages/api/admin/orders.js'), 'utf8')
const adminProductsApi = fs.readFileSync(path.join(process.cwd(), 'pages/api/admin/products.js'), 'utf8')
const adminBrowser = fs.readFileSync(path.join(process.cwd(), 'lib/supabaseAdminBrowser.js'), 'utf8')
const adminAuthorization = fs.readFileSync(path.join(process.cwd(), 'lib/admin/authorization.js'), 'utf8')
const middleware = fs.readFileSync(path.join(process.cwd(), 'middleware.ts'), 'utf8')
const adminSupabaseConfig = fs.readFileSync(path.join(process.cwd(), 'lib/admin/supabaseConfig.js'), 'utf8')
const reservationMigration = fs.readFileSync(path.join(process.cwd(), 'supabase/migrations/20260908133500_fix_inventory_reservation_expiry_order_status.sql'), 'utf8')
const homepage = fs.readFileSync(path.join(process.cwd(), 'components/HomepageExperience.js'), 'utf8')
const contact = fs.readFileSync(path.join(process.cwd(), 'pages/contact.js'), 'utf8')
const app = fs.readFileSync(path.join(process.cwd(), 'pages/_app.js'), 'utf8')
const globalEntry = fs.readFileSync(path.join(process.cwd(), 'styles/r2-global-entry.css'), 'utf8')
const mobile = fs.readFileSync(path.join(process.cwd(), 'styles/mobile-lock.css'), 'utf8')
const theme = fs.readFileSync(path.join(process.cwd(), 'styles/r2-cross-page-theme-final.css'), 'utf8')
const revealSafety = fs.readFileSync(path.join(process.cwd(), 'styles/r2-home-reveal-safety-v56.css'), 'utf8')
const catalogCleanCss = fs.readFileSync(path.join(process.cwd(), 'styles/r2-catalog-clean-v37.css'), 'utf8')
const productCard = fs.readFileSync(path.join(process.cwd(), 'components/catalog/ProductCard.jsx'), 'utf8')

if (!products.includes(".from('products')")) throw new Error('Catalog must use public.products source of truth')
if (!products.includes(".eq('is_active', true)")) throw new Error('Catalog active-status filter missing')
if (!products.includes("select(COLUMNS")) throw new Error('Catalog schema mapping missing')
if (!apiProducts.includes('.limit(limit)')) throw new Error('Products API limit handling missing')
if (!apiProducts.includes("count: 'exact'")) throw new Error('Products API exact count missing')
if (!orders.includes('PAYMENT_METHODS')) throw new Error('Order payment validation missing')
if (!orders.includes("select('id,name,price,category,is_active')")) throw new Error('Checkout catalog schema mapping missing')
if (!orders.includes('create_order_atomic')) throw new Error('Atomic order RPC integration missing')
if (!checkout.includes("fetch('/api/orders'")) throw new Error('Checkout order API integration missing')
if (!checkout.includes("localStorage.getItem('r2-cart')")) throw new Error('Guest cart persistence missing')
if (!auth.includes('Akun tetap opsional')) throw new Error('Optional account messaging missing')
if (!auth.includes('Lanjut sebagai Tamu')) throw new Error('Guest account bypass missing')
if (!callback.includes('exchangeCodeForSession')) throw new Error('OAuth callback exchange missing')
if (!health.includes(".from('products')")) throw new Error('Health check is not tied to public.products')
if (!adminLogin.includes('signInWithPassword')) throw new Error('Admin password authentication missing')
if (!adminLogin.includes('/api/admin/session')) throw new Error('Admin server verification missing')
if (!adminDashboard.includes('/api/admin/orders')) throw new Error('Admin dashboard order API integration missing')
if (!adminDashboard.includes('/api/admin/session')) throw new Error('Admin dashboard session verification missing')
if (!adminDashboard.includes('const loadRequestRef = useRef(0)') || !adminDashboard.includes('requestId !== loadRequestRef.current')) {
  throw new Error('Admin dashboard must ignore stale overlapping refresh responses')
}
if (!adminSession.includes('requireAdmin')) throw new Error('Admin session authorization guard missing')
if (!adminAuthorization.includes('ADMIN_UUID')) throw new Error('Central admin UUID verification missing')
if (!adminOrders.includes('admin_dashboard_snapshot')) throw new Error('Admin monitoring RPC integration missing')
if (!adminOrders.includes('admin_update_order_status')) throw new Error('Admin status RPC integration missing')
if (!adminOrders.includes('requireAdmin')) throw new Error('Admin order authorization guard missing')
if (!adminProductsApi.includes('process.env.SUPABASE_SECRET_KEY') || !adminProductsApi.includes('process.env.SUPABASE_SERVICE_ROLE_KEY')) {
  throw new Error('Admin products API must support both configured server-only Supabase keys')
}
if (!adminProductsApi.includes('async function withServiceClient') || !adminProductsApi.includes('trying the configured fallback key')) {
  throw new Error('Admin products API must retry the secondary server key only after an invalid API key response')
}
if (!adminProductsApi.includes('index === clients.length - 1')) {
  throw new Error('Admin products API must stop retrying after the configured server keys are exhausted')
}
if (!adminProductsApi.includes('invalid api key')) throw new Error('Admin products API key rejection is not handled safely')
if (!adminBrowser.includes('createBrowserSupabaseClient')) throw new Error('Cookie-based admin browser client missing')
if (!adminAuthorization.includes('verifyAdminToken')) throw new Error('Central admin authorization guard missing')
if (!middleware.includes('supabase.auth.getUser()')) throw new Error('Admin middleware Auth validation missing')
if (![adminBrowser, adminAuthorization, middleware].every((source) => source.includes('ADMIN_SUPABASE_URL') && source.includes('ADMIN_SUPABASE_PUBLISHABLE_KEY'))) {
  throw new Error('Admin login, API verification, and middleware must share the production Supabase configuration')
}
if (!adminSupabaseConfig.includes('process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY') || !adminSupabaseConfig.includes('process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY')) {
  throw new Error('Admin auth must use the configured public Supabase key instead of a pinned key')
}
if ((reservationMigration.match(/pg_catalog\.to_regclass\('public\.inventory_reservations'\)/g) || []).length < 2) {
  throw new Error('Inventory reservation migration must safely handle a missing optional table')
}
if (contact.includes('6283169386894') || contact.includes('62881010104981') || contact.includes('Sales 2') || contact.includes('Sales 3')) {
  throw new Error('Hubungi Kami must not expose Sales 2 and Sales 3 contacts')
}
if (!contact.includes('https://www.r2nusantara-shop.my.id/') || !contact.includes('www.r2nusantara-shop.my.id')) {
  throw new Error('Hubungi Kami website preview must use the new official domain')
}
if (checkout.includes('6283169386894') || checkout.includes('62881010104981') || checkout.includes('Sales 2') || checkout.includes('Sales 3')) {
  throw new Error('Checkout must expose only the approved Sales 1 contact')
}
if (!checkout.includes("const WA_BUSINESS = '6285715905079'") || !checkout.includes('Sales 1 · +62 857-1590-5079')) {
  throw new Error('Checkout Sales 1 contact must use the approved WhatsApp Business number')
}
if (!checkout.includes('https://wa.me/') || !checkout.includes('sales-whatsapp-card') || !checkout.includes('aria-label="WhatsApp Business"')) {
  throw new Error('Checkout must provide an accessible WhatsApp Business contact card')
}
if (!homepage.includes('Login Admin')) throw new Error('Admin login navigation missing from site drawer')
if (!homepage.includes("fetch('/api/products?limit=1'")) throw new Error('Homepage catalog count should fetch only the required product row')
if (!homepage.includes('<link rel="preload" as="image" href="/assets/logo/hero-bg.jpg"')) throw new Error('Homepage hero image preload missing')
if (homepage.includes('preconnect" href="https://images.unsplash.com"')) throw new Error('Unused Unsplash preconnect should not be shipped')
if (!app.includes("import '../styles/r2-global-entry.css'")) throw new Error('Consolidated global CSS entrypoint is not registered')
if (!globalEntry.includes("@import url('./mobile-lock.css')")) throw new Error('Global mobile lock is not registered in consolidated entrypoint')
if (!globalEntry.includes("@import url('./r2-cross-page-theme-final.css')")) throw new Error('Canonical visual system is not registered in consolidated entrypoint')
if (!globalEntry.includes("@import url('./r2-home-reveal-safety-v56.css')")) throw new Error('Homepage reveal safety layer is not registered')
if (!revealSafety.includes('opacity: 1 !important') || !revealSafety.includes('visibility: visible !important')) throw new Error('Homepage reveal safety must fail open and keep content visible')
if (!revealSafety.includes('[data-home-reveal][data-reveal-ready]')) throw new Error('Legacy homepage reveal selector is not covered')
if (!mobile.includes('@media (max-width:620px)')) throw new Error('Mobile breakpoint missing')
if (!theme.includes('--r2-gold')) throw new Error('Canonical visual token system missing')
if (!productCard.includes('data-catalog=')) throw new Error('ProductCard must expose a stable catalog data attribute')
if (!catalogCleanCss.includes('.r2-clean-grid>[data-catalog]{content-visibility:auto;')) throw new Error('Catalog deferral selector must target the stable ProductCard data attribute')
if (!catalogCleanCss.includes('.r2-clean-grid.list>[data-catalog]{contain-intrinsic-size:auto 190px}')) throw new Error('Catalog list selector must target the stable ProductCard data attribute')
if (!catalogCleanCss.includes('.r2-clean-grid>[data-catalog]{transition:none}')) throw new Error('Reduced-motion catalog selector must target the stable ProductCard data attribute')

const directGlobalCssImports = [...app.matchAll(/import ['"]\.\.\/styles\/([^'"]+\.css)['"]/g)].map(m => m[1])
if (directGlobalCssImports.length !== 1 || directGlobalCssImports[0] !== 'r2-global-entry.css') {
  throw new Error(`Expected exactly one global CSS entrypoint, found: ${directGlobalCssImports.join(', ') || 'none'}`)
}

require('./css-declaration-audit.js')
require('./css-cascade-map.js')
console.log('R2 NUSANTARA production smoke test: PASS')

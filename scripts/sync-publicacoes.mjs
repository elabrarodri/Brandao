import fs from 'fs/promises';
import { chromium } from 'playwright';

const LOGIN_URL = 'https://app.faz.adv.br/#/login';
const PUBLICACOES_URL = 'https://app.faz.adv.br/#/publicacoes/nao-lidas';
const OUTPUT_PATH = 'data/publicacoes.json';

const EMAIL = process.env.FAZ_EMAIL;
const SENHA = process.env.FAZ_SENHA;

if (!EMAIL || !SENHA) {
  console.error('Defina FAZ_EMAIL e FAZ_SENHA nas variáveis de ambiente.');
  process.exit(1);
}

const text = async (locator) => (await locator.textContent())?.trim() || '';

async function run() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    await page.goto(LOGIN_URL, { waitUntil: 'domcontentloaded', timeout: 120000 });

    const emailSelector = 'input[type="email"], input[name*="mail" i], input[placeholder*="mail" i], input[type="text"]';
    const senhaSelector = 'input[type="password"], input[name*="senha" i], input[placeholder*="senha" i]';

    await page.locator(emailSelector).first().fill(EMAIL);
    await page.locator(senhaSelector).first().fill(SENHA);

    const btnEntrar = page.getByRole('button', { name: /entrar|acessar|login/i }).first();
    if (await btnEntrar.isVisible().catch(() => false)) {
      await btnEntrar.click();
    } else {
      await page.keyboard.press('Enter');
    }

    await page.waitForURL(/#\/(home|dashboard|publicacoes)/i, { timeout: 120000 }).catch(() => {});
    await page.goto(PUBLICACOES_URL, { waitUntil: 'networkidle', timeout: 120000 });

    const cards = page.locator('mat-card, .mat-card, .card, tr, li').filter({ hasText: /publica|processo|tribunal|diário|diario/i });
    const count = await cards.count();

    const itens = [];
    for (let i = 0; i < count; i += 1) {
      const card = cards.nth(i);
      const conteudo = (await card.innerText()).trim();
      if (!conteudo || conteudo.length < 20) continue;

      let data = '';
      const dataMatch = conteudo.match(/\b\d{2}\/\d{2}\/\d{4}\b/);
      if (dataMatch) data = dataMatch[0];

      itens.push({
        id: `${Date.now()}-${i}`,
        data,
        conteudoCompleto: conteudo,
      });
    }

    const payload = {
      origem: PUBLICACOES_URL,
      atualizadoEm: new Date().toISOString(),
      total: itens.length,
      publicacoes: itens,
    };

    await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
    console.log(`Arquivo atualizado: ${OUTPUT_PATH} (${itens.length} publicações)`);
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('Falha na sincronização:', err);
  process.exit(1);
});

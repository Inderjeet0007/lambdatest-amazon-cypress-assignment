export function extractPriceText($root) {
  const selectors = [
    '.a-price .a-offscreen',
    '#corePriceDisplay_desktop_feature_div .a-offscreen',
    '#priceblock_ourprice',
    '#priceblock_dealprice',
    '#tp_price_block_total_price_ww',
    'span[data-a-color="price"] .a-offscreen',
    '.apexPriceToPay .a-offscreen'
  ];

  for (const sel of selectors) {
    const el = $root.find(sel);
    if (el && el.length) {
      return Cypress.$(el[0]).text().trim();
    }
  }
  return '';
}
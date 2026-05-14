const MOCK: Record<string, string> = {
  'customer.first_name': 'Alex',
  'customer.last_name': 'Johnson',
  'customer.name': 'Alex Johnson',
  'customer.email': 'alex@example.com',
  'billing_address.first_name': 'Alex',
  'billing_address.last_name': 'Johnson',
  'billing_address.address1': '42 Maple Street',
  'billing_address.city': 'Melbourne',
  'billing_address.province_code': 'VIC',
  'billing_address.zip': '3000',
  'shipping_address.first_name': 'Alex',
  'shipping_address.last_name': 'Johnson',
  'shipping_address.address1': '42 Maple Street',
  'shipping_address.city': 'Melbourne',
  'shipping_address.province_code': 'VIC',
  'shipping_address.zip': '3000',
  'name': '#1001',
  'shop.name': 'My Store',
  'shop.url': '#',
  'shop.email': 'hello@mystore.com',
  'shop.domain': 'mystore.myshopify.com',
  'order_status_url': '#',
  'subtotal_price': '$95.00',
  'total_price': '$105.00',
  'tax_price': '$10.00',
  'shipping_method.title': 'Standard Shipping',
  'shipping_method.price': '$10.00',
  'created_at': new Date().toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' }),
  'financial_status': 'paid',
  'tracking_number': 'TRK123456789',
  'tracking_url': '#',
  'tracking_company': 'Australia Post',
  'gift_card.code': 'GIFT-XXXX-XXXX',
  'gift_card.initial_value': '$50.00',
  'gift_card.balance': '$50.00',
  'store_credit.balance': '$25.00',
  'refund_amount': '$25.00',
};

const MOCK_PRODUCT_ROW = `
<tr class="row-border-bottom">
  <th class="table-stack product-image-wrapper stack-column-center" width="1" style="mso-line-height-rule: exactly; border-bottom-width: 1px; border-bottom-color: #e5e5e5; border-bottom-style: solid; padding: 11px 11px 11px 0;" valign="middle">
    <img width="90" src="https://placehold.co/90x90/f5f5f5/999?text=Product" alt="Sample Product" style="width:90px;max-width:90px;height:auto;border-radius:0;display:block;">
  </th>
  <th class="product-details-wrapper table-stack stack-column" style="mso-line-height-rule: exactly; border-bottom-width: 1px; border-bottom-color: #e5e5e5; border-bottom-style: solid; padding: 11px 0;" valign="middle">
    <table cellspacing="0" cellpadding="0" border="0" width="100%">
      <tr>
        <th class="line-item-description" style="font-size:15px;line-height:22px;color:#000000;padding:11px 6px 11px 0;" align="left" valign="top">
          <p style="margin:0;">Sample Product</p>
        </th>
        <th class="right line-item-qty" width="1" style="min-width:60px;white-space:nowrap;padding:11px 6px 11px 22px;" align="right" valign="top">
          <p style="margin:0;">x&nbsp;1</p>
        </th>
        <th class="right line-item-line-price" width="1" style="min-width:60px;white-space:nowrap;padding:11px 0 11px 22px;" align="right" valign="top">
          <p style="margin:0;">$49.00</p>
        </th>
      </tr>
    </table>
  </th>
</tr>
<tr class="row-border-bottom">
  <th class="table-stack product-image-wrapper stack-column-center" width="1" style="mso-line-height-rule: exactly; border-bottom-width: 1px; border-bottom-color: #e5e5e5; border-bottom-style: solid; padding: 11px 11px 11px 0;" valign="middle">
    <img width="90" src="https://placehold.co/90x90/f5f5f5/999?text=Product" alt="Another Product" style="width:90px;max-width:90px;height:auto;border-radius:0;display:block;">
  </th>
  <th class="product-details-wrapper table-stack stack-column" style="mso-line-height-rule: exactly; border-bottom-width: 1px; border-bottom-color: #e5e5e5; border-bottom-style: solid; padding: 11px 0;" valign="middle">
    <table cellspacing="0" cellpadding="0" border="0" width="100%">
      <tr>
        <th class="line-item-description" style="font-size:15px;line-height:22px;color:#000000;padding:11px 6px 11px 0;" align="left" valign="top">
          <p style="margin:0;">Another Product</p>
        </th>
        <th class="right line-item-qty" width="1" style="min-width:60px;white-space:nowrap;padding:11px 6px 11px 22px;" align="right" valign="top">
          <p style="margin:0;">x&nbsp;2</p>
        </th>
        <th class="right line-item-line-price" width="1" style="min-width:60px;white-space:nowrap;padding:11px 0 11px 22px;" align="right" valign="top">
          <p style="margin:0;">$46.00</p>
        </th>
      </tr>
    </table>
  </th>
</tr>
`;

export function mockLiquid(html: string): string {
  let r = html;

  // Remove HTML comments (keep content clean)
  r = r.replace(/<!--\[if[^\]]*\]>[\s\S]*?<!\[endif\]-->/g, '');

  // Remove capture blocks entirely
  r = r.replace(/\{%-?\s*capture[\s\S]*?endcapture\s*-?%\}/g, '');

  // Remove assign statements
  r = r.replace(/\{%-?\s*assign[^%]*%\}/g, '');

  // Replace for loops with mock product rows (target line_items loop)
  r = r.replace(/\{%-?\s*for line_item in line_items\s*-?%\}[\s\S]*?\{%-?\s*endfor\s*-?%\}/g, MOCK_PRODUCT_ROW);

  // Replace for loops over transactions with a mock row
  r = r.replace(
    /\{%-?\s*for transaction in transactions[\s\S]*?endfor\s*-?%\}/g,
    '<tr><th colspan="2" style="padding:6px 0;font-size:15px;">Visa (••••4242) — $105.00</th></tr>'
  );

  // Replace for loops over discount_applications (remove)
  r = r.replace(/\{%-?\s*for discount[\s\S]*?endfor\s*-?%\}/g, '');

  // Remove remaining for loops
  r = r.replace(/\{%-?\s*for\s+\w+\s+in\s+\w+[\s\S]*?endfor\s*-?%\}/g, '');

  // Handle unless/endunless (keep body)
  r = r.replace(/\{%-?\s*unless[^%]*%\}([\s\S]*?)\{%-?\s*endunless\s*-?%\}/g, '$1');

  // Handle if/elsif/else/endif — flatten to first branch
  r = r.replace(
    /\{%-?\s*if[^%]*%\}([\s\S]*?)(?:\{%-?\s*elsif[^%]*%\}[\s\S]*?)?(?:\{%-?\s*else\s*-?%\}[\s\S]*?)?\{%-?\s*endif\s*-?%\}/g,
    '$1'
  );

  // Replace {{ variable | filters }} with mock values
  r = r.replace(/\{\{-?\s*([^}|]+?)(?:\s*\|[^}]*)?\s*-?\}\}/g, (_, varPath) => {
    const key = varPath.trim();
    if (MOCK[key] !== undefined) return MOCK[key];
    // Try partial match
    for (const [mockKey, val] of Object.entries(MOCK)) {
      if (key.startsWith(mockKey)) return val;
    }
    return '';
  });

  // Remove remaining liquid tags
  r = r.replace(/\{%-?[^%]*-?%\}/g, '');
  r = r.replace(/\{\{-?[^}]*-?\}\}/g, '');

  return r;
}

export interface EmailTemplate {
  id: string;
  label: string;
  description: string;
  file: string;
}

export const EMAIL_TEMPLATES: EmailTemplate[] = [
  {
    id: 'order_confirmation',
    label: 'Order confirmation',
    description: 'Sent when a customer places an order',
    file: '/templates/order_confirmation.html',
  },
  {
    id: 'shipping_confirmation',
    label: 'Shipping confirmation',
    description: 'Sent when an order is fulfilled',
    file: '/templates/shipping_confirmation.html',
  },
  {
    id: 'shipping_update',
    label: 'Shipping update',
    description: 'Sent when tracking info changes',
    file: '/templates/shipping_update.html',
  },
  {
    id: 'out_for_delivery',
    label: 'Out for delivery',
    description: 'Sent when order is out for delivery',
    file: '/templates/out_for_delivery.html',
  },
  {
    id: 'delivered',
    label: 'Delivered',
    description: 'Sent when order is delivered',
    file: '/templates/delivered.html',
  },
  {
    id: 'order_edited',
    label: 'Order edited',
    description: 'Sent when a merchant edits an order',
    file: '/templates/order_edited.html',
  },
  {
    id: 'order_canceled',
    label: 'Order cancelled',
    description: 'Sent when an order is cancelled',
    file: '/templates/order_canceled.html',
  },
  {
    id: 'order_refund',
    label: 'Order refund',
    description: 'Sent when a refund is issued',
    file: '/templates/order_refund.html',
  },
  {
    id: 'order_payment_receipt',
    label: 'Payment receipt',
    description: 'Sent as a payment receipt',
    file: '/templates/order_payment_receipt.html',
  },
  {
    id: 'order_link',
    label: 'Order invoice',
    description: 'Sent as an order invoice / draft order',
    file: '/templates/order_link.html',
  },
  {
    id: 'new_gift_card',
    label: 'Gift card',
    description: 'Sent when a gift card is issued',
    file: '/templates/new_gift_card.html',
  },
  {
    id: 'store_credit_issued',
    label: 'Store credit issued',
    description: 'Sent when store credit is added',
    file: '/templates/store_credit_issued.html',
  },
];

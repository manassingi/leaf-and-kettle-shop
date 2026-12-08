export const products = [
  { id: "assam", name: "Assam Breakfast", price: 420, note: "Malty, bold, made for milk" },
  { id: "darjeeling", name: "Darjeeling First Flush", price: 690, note: "Light, floral, muscatel" },
  { id: "masala", name: "Masala Chai Blend", price: 380, note: "Cardamom, ginger, clove" },
  { id: "nilgiri", name: "Nilgiri Frost", price: 510, note: "Bright and brisk, great iced" },
];

/** Price in rupees after a percentage discount, rounded to the rupee. */
export function discounted(price, percent) {
  if (percent < 0 || percent > 90) throw new RangeError("discount out of range");
  return Math.round(price * (1 - percent / 100));
}

const cssConsts = {
  darkerColor: '#EBEBEE',
  softColor: '#F5F5F8',
  whiterColor: '#FBFBFC',
  mutedColor: '#8B95A6',
  quietColor: '#C9C9C9',
  hintColor: '#A6A6A6',
  greyColor: '#C6C6C1',
  bookColor: '#F28500',
  movieColor: '#0F52BA',
  gameColor: '#BF40BF',
  cornerRadius: 12,
  inkColor: '#141619',
};

export default cssConsts;

// Share of the category color in the button fill. The rest is white, so the
// button reads as that type without the pure orange, blue, or purple.
const CATEGORY_TINT = 0.4;

const mixWithWhite = (hex, amount) => {
  const value = hex.replace('#', '');
  const channel = (offset) => {
    const mixed = Math.round(parseInt(value.slice(offset, offset + 2), 16) * amount + 255 * (1 - amount));
    return mixed.toString(16).padStart(2, '0');
  };
  return `#${channel(0)}${channel(2)}${channel(4)}`;
};

export const categorySoftColor = (category) => {
  const base = cssConsts[`${category}Color`];
  return base ? mixWithWhite(base, CATEGORY_TINT) : cssConsts.inkColor;
};
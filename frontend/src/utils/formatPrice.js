// Se crea una sola vez porque instanciar Intl.NumberFormat es costoso
const priceFormatter = new Intl.NumberFormat('es-DO', {
  style: 'currency',
  currency: 'DOP',
});

export const formatPrice = (value) => priceFormatter.format(value);

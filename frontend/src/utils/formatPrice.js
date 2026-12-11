// Se crean una sola vez porque instanciar Intl.NumberFormat es costoso
const wholeFormatter = new Intl.NumberFormat('es-DO', { maximumFractionDigits: 0 });
const decimalFormatter = new Intl.NumberFormat('es-DO', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

// Muestra RD$ 3,490 y deja los centavos solo cuando el precio los tiene
export const formatPrice = (value) => {
  const amount = Number.isFinite(Number(value)) ? Number(value) : 0;
  const formatter = Number.isInteger(amount) ? wholeFormatter : decimalFormatter;
  return `RD$ ${formatter.format(amount)}`;
};

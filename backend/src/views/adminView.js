const formatAdminSummary = (summary) => ({
  totalProducts: summary.totalProducts || 0,
});

module.exports = { formatAdminSummary };

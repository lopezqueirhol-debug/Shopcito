const formatAdminSummary = (summary) => ({
  totalProducts: summary.totalProducts || 0,
  totalUsers: summary.totalUsers || 0,
});

module.exports = { formatAdminSummary };

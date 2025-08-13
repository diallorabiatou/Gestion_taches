// helper simple pour pagination
const paginate = (query, { page = 1, limit = 10 }) => {
  const p = Math.max(parseInt(page, 10) || 1, 1);
  const l = Math.max(parseInt(limit, 10) || 10, 1);
  const skip = (p - 1) * l;
  return { skip, limit: l, page: p };
};

module.exports = paginate;
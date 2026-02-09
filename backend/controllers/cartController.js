let cart = [];

exports.addToCart = (req, res) => {
  const { productId, quantity } = req.body;

  const existing = cart.find(item => item.productId === productId);

  if (existing) {
    existing.quantity = quantity;
  } else {
    cart.push({ productId, quantity });
  }

  res.json(cart);
};

exports.getCart = (req, res) => {
  res.json(cart);
};

module.exports = (req, res, next) => {
  if (req.headers.authorization !== "secure-token") {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
};

exports.isAdmin = (req, res, next) => {
  try {
    let user = req.headers.passphrase;
    
    if (user !== "admin") {
      res.status(401).json({
        message: "admin access only",
      });
    }
    next();
  } catch (error) {
    res.status(500).json({
      message: "invalid passphrase",
    });
    console.log(error);
  }
};

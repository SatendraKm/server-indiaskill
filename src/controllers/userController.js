exports.login = async (req, res) => {
  try {
    const { passphrase } = req.body;
    if (passphrase === "admin") {
      res.status(200).json({
        message: "Login successfull",
      });
    }
  } catch (error) {
    res.status(500).json({
      message: "failed to fetch",
      error: error,
    });
  }
};

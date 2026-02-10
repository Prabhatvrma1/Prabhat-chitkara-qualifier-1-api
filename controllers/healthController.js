const { OFFICIAL_EMAIL } = require('../config');

exports.health = (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL
  });
};

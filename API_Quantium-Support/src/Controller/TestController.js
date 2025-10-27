// src/Controller/TestController.js
class TestController {
  static async getTest(req, res, next) {
    try {
      const result = await require('../Services/TestService').getTest();
      res.json({ message: result });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = TestController;

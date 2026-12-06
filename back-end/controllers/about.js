const About = require('../models/about');
const aboutRouter = require('express').Router();

aboutRouter.get('/', async (request, response, next) => {
  try {
    const aboutContent = await About.getSingleton();
    response.json(aboutContent);
  } catch (err) {
    next(err);
  }
});

aboutRouter.put('/', async (request, response, next) => {
  try {
    const aboutContent = await About.updateSingleton(request.body);
    response.json(aboutContent);
  } catch (err) {
    next(err);
  }
});

module.exports = aboutRouter;
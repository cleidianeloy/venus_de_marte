const express = require('express');
const app = express();

const cors = require('cors');

const middleware = require('./utils/middleware');
const logger = require('./utils/logger');
const config = require('./utils/config');

const contactRouter = require('./controllers/contact');
const aboutRouter = require('./controllers/about');
const projectRouter = require('./controllers/project');
const agendaRouter = require('./controllers/agenda');

const mongoose = require('mongoose');
mongoose.set('strictQuery', false);
logger.info('connecting to', config.MONGODB_URI);
mongoose.connect(config.MONGODB_URI)
    .then(result => {
        logger.info('connected to MongoDB')
    })
    .catch((error) => {
        logger.error('error connecting to MongoDB:', error.message)
    });

app.use(cors())
app.use(express.static('build'))
app.use(express.json())

app.use(middleware.requestLogger)
app.use('/api/contact', contactRouter);
app.use('/api/about', aboutRouter);
app.use('/api/project', projectRouter);
app.use('/api/agenda', agendaRouter);

app.use(middleware.unknownEndpoint)
app.use(middleware.errorHandler)

module.exports = app
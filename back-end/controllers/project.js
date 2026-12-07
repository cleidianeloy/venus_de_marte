const  Project = require('../models/project');
const projectRouter = require('express').Router();

projectRouter.get('/', async  (request, response, next)=>{
    try{
        const projects = Project.find({});
        response.json(projects);
    }catch(err){
        next(err)
    }

})
const  Project = require('../models/project');
const projectRouter = require('express').Router();

projectRouter.get('/', async  (request, response, next)=>{
    try{
        const projects = await Project.find({});
        response.status(200).json(projects);
    }catch(err){
        next(err)
    }

})
projectRouter.get('/:id', async  (request, response, next)=>{
    try{
    const { id } = request.params;
        const project = await Project.findById(id);
        if(!project){
          return response.status(404).json({message: 'project does not exist'})
        }
         response.status(200).json(project);
    }catch(err){
        next(err)
    }
})
//verificar se faz sentido criar uma rota pras proximas apenas para o admin
projectRouter.post('/', async (request, response, next)=>{
    //todo: fazer a parte de testar se está logado pra criar
    try{
        const {title, photoUrl, moreAboutUrl, description} = request.body;

        if(!title){
            return response.status(401).json({message: 'project must have a title'})
        }

        if(!photoUrl){
            //todo: verificar se da pra testar se a url é valida
           return response.status(401).json({message: 'project must have a photo url'})
        }
        if(!description){
            //todo: verificar se da pra testar se a url é valida
           return response.status(401).json({message: 'project must have a description'})
        }

        const totalProjects = await Project.countDocuments();

        const project = new Project({
            title: title, 
            photoUrl: photoUrl,
            moreAboutUrl: moreAboutUrl,
            description: description,
            order: totalProjects
        })

        const savedProject = await project.save();
        response.status(201).json(savedProject);

    }catch(err){
        next(err)
    }
})

projectRouter.put('/:id', async (request, response, next) => {
//todo: fazer a parte de testar se está logado pra atualizar
  try {
    const { id } = request.params;
    const update = request.body;

    const updatedProject = await Project.findOneAndUpdate(
      {_id: id },
      update,
      { new: true,
        runValidators: true }
    );

    if (!updatedProject) {
      return response.status(404).json({ message: 'project does not exist.' });
    }

    return response.status(200).json(updatedProject);
  } catch (error) {
    return next(error);
  }
});
projectRouter.delete('/:id', async (request, response, next) => {
 //todo: fazer a parte de testar se está logado pra deletar
  try {
    const { id } = request.params;

    const deletedProject = await Project.findOneAndDelete({_id: id });

    if (!deletedProject) {
      return response.status(404).json({ message: 'project does not exist.' });
    }

    return response.status(204).end()
  } catch (error) {
    return next(error);
  }
});

module.exports = projectRouter;
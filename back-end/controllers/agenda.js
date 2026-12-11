const  Event = require('../models/event');
const agendaRouter = require('express').Router();

agendaRouter.get('/', async (request, response, next) => {
    //- GET `/agenda` (público)
    try{
        const event = await Event.find({});
        response.status(200).json(event);
    }catch(error){
        next(error)
    }
})
agendaRouter.get('/:id', async(request, response, next) => {
    //- GET `/admin/agenda/:id` (detalhe)
    try{
        const {id} = request.params;
        const event = await Event.findById(id);
        if(!event){
            return response.status(404).json({message: 'event does not exist'})
        }
        response.status(200).json(event);
    }catch(error){
        next(error)
    }
})
agendaRouter.post('/', async (request, response, next) => {
    //- POST `/admin/agenda`
    try{
        const {name, date, location, description, moreAbout} = request.body;
        if(!name){
             return response.status(404).json({message: 'event must have a name'})
        }
        if(!date){
             return response.status(404).json({message: 'event must have a date'})
        }
        if(!location){
             return response.status(404).json({message: 'event must have a location'})
        }
        if(!description){
             return response.status(404).json({message: 'event must have a description'})
        }

        const event = new Event({
            name: name,
            date: date,
            location: location,
            description: description,
            moreAbout: moreAbout
        })

        const savedEvent = await event.save();
        response.status(201).json(savedEvent);

    }catch(error){
        next(error)
    }
})
agendaRouter.put('/:id', async (request, response, next) => {
    //- PUT `/admin/agenda/:id`
    try{
        const {id} = request.params;
        const update = request.body;
        const updatedEvent = await Event.findOneAndUpdate(
              {_id: id },
              update,
              { new: true,
                runValidators: true }
            );
        
        if (!updatedEvent) {
            return response.status(404).json({ message: 'event does not exist.' });
        }
        
        return response.status(200).json(updatedEvent);
    }catch(error){
        next(error)
    }
})
agendaRouter.delete('/:id', async(request, response, next) => {
    //- DELETE `/admin/agenda/:id`
    try{
        const { id } = request.params;

        const deletedEvent = await Event.findOneAndDelete({_id: id });

        if (!deletedEvent) {
        return response.status(404).json({ message: 'event does not exist.' });
        }

        return response.status(204).end();
    }catch(error){
        next(error)
    }
})
module.exports = agendaRouter;
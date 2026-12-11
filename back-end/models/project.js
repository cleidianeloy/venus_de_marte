const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    title: {
      type: String, 
      required: true
      }, 
    photoUrl: {
      type: String, 
      required: true}, 
    description: {
      type: String,
      required: true
    },
    moreAboutUrl: {
      type: String
    },
    order: {
      type: Number
    }
  })

projectSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  }
});
module.exports = mongoose.model('Project', projectSchema);
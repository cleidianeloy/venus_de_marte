const mongoose = require('mongoose');

const aboutSchema = new mongoose.Schema({
  singletonKey: {
    type: String,
    default: 'about-page',
    unique: true,
    immutable: true
  },
  // TODO: lidar com texto markdown quando for pro front-end - react-markdown
  bioText: {
    type: String,
    default: [
      'Vênus de Marte é uma artista multimídia, performer e ícone do pop/punk underground. Sua arte transmídia explode em música, performance ao vivo e poesia, desafiando normas e celebrando a estética queer.',
      'Com raízes no cenário periférico, ela se destaca por sua abordagem crua e inconfundível, fundindo o caos urbano com a sofisticação pop. Vênus não apenas cria, ela se manifesta como uma força indomável na cultura contemporânea, sempre empurrando os limites e convidando o público para um universo de alta intensidade e autenticidade.'
    ].join('\n\n')
  },
  photoUrl: {
    type: String,
    default: 'https://res.cloudinary.com/qzrlaax1/image/upload/f_auto,q_auto,w_500/v1783736893/3_l8vyso.jpg'
  },
  title: {
    type: String,
    default: '+ DIVA POP DO UNDERGROUND >'
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
});

aboutSchema.pre('save', async function () {
  if (this.isNew) {
    const count = await this.constructor.countDocuments();
    if (count > 0) {
      throw new Error('Only one content document is allowed for this page.');
    }
    return;
  }

  this.lastUpdated = new Date();
});

aboutSchema.pre('findOneAndUpdate', function () {
  this.set({ lastUpdated: new Date() });
});

aboutSchema.statics.getSingleton = async function () {
  let doc = await this.findOne({ singletonKey: 'about-page' });
  if (!doc) {
    doc = await this.findOneAndUpdate(
      { singletonKey: 'about-page' },
      { $setOnInsert: { singletonKey: 'about-page' } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }
  return doc;
};

aboutSchema.statics.updateSingleton = async function (data) {
  const safeData = { ...data };
  delete safeData.singletonKey;
  delete safeData._id;
  delete safeData.id;

  return this.findOneAndUpdate(
    { singletonKey: 'about-page' },
    {
      $set: { ...safeData, lastUpdated: new Date() },
      $setOnInsert: { singletonKey: 'about-page' }
    },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
  );
};

aboutSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
    delete returnedObject.singletonKey;
  }
});

module.exports = mongoose.model('About', aboutSchema);
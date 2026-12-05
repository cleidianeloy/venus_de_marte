const mongoose = require('mongoose');
const aboutShema = new mongoose.Schema({
    bioText:{
        type: String
    },
    photoUrl: {
        type: String
    },
    title: {
        type: String
    },
    lastUpdat: {
        type: Date
    }
})
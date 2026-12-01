const mongoose = require("mongoose");

const playerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    xp: {
        type: Number,
        default: 0
    },

    lives: {
        type: Number,
        default: 3
    },

    level: {
        type: Number,
        default: 1
    },

    progress: {
        type: Number,
        default: 0
    },

    badge: {
        type: String,
        default: "Beginner"
    },

    completedLevels: {
        type: [Number],
        default: []
    }
});

module.exports = mongoose.model("Player", playerSchema);
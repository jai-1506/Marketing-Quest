const express = require("express");
const router = express.Router();

const Player = require("../models/Player");

// Create a new player
router.post("/", async (req, res) => {
    try {
        const player = new Player(req.body);
        await player.save();

        res.status(201).json({
            message: "Player created successfully",
            player
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

// Get player by name
router.get("/:name", async (req, res) => {
    try {
        const player = await Player.findOne({
            name: req.params.name
        });

        if (!player) {
            return res.status(404).json({
                message: "Player not found"
            });
        }

        res.json(player);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

// Update player by name
router.put("/:name", async (req, res) => {

    try {

        const player = await Player.findOneAndUpdate(

            { name: req.params.name },

            req.body,

            { new: true }

        );

        if (!player) {
            return res.status(404).json({
                message: "Player not found"
            });
        }

        res.json({
            message: "Player updated successfully",
            player
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

// Delete player
router.delete("/:id", async (req, res) => {
    try {

        await Player.findByIdAndDelete(req.params.id);

        res.json({
            message: "Player deleted successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

module.exports = router;
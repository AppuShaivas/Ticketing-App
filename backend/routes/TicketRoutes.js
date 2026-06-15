const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');

// CREATE TICKET
router.post('/', async (req, res) => {
    try {
        const newTicket=new Ticket({
            title:req.body.title,
            description:req.body.description,
            priority:req.body.priority,
            createdBy:req.body.createdBy,
            status:req.body.status
        });

        const savedTicket = await newTicket.save();

        res.status(201).json(savedTicket);
    } catch (err) {
        console.error(err);
        res.status(400).json({
            message: 'Failed to save data',
            error: err.message
        });
    }
});

router.get('/', async (req, res) => {
    try {
        const tickets = await Ticket.find();
        res.status(200).json(tickets);
    } catch (err) {
        res.status(500).json({
            message: 'Failed to retrieve tickets',
            error: err.message
        });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const updatedTicket = await Ticket.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(updatedTicket);
    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await Ticket.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: 'Ticket Deleted Successfully'
        });
    } catch (err) {
        res.status(400).json({
            error: err.message
        });
    }
});

module.exports = router;
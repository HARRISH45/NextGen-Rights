const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // Import CORS

const app = express();
const port = 5000;

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/miniproject', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

// Create a Mongoose schema and model for feedback
const feedbackSchema = new mongoose.Schema({
    law: String,
    feedback: String,
});

const Feedback = mongoose.model('Feedback', feedbackSchema);

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // For parsing application/json

// Route to submit feedback
app.post('/submit-feedback', async (req, res) => {
    const { selectedLaw, feedback } = req.body;

    // Validate input
    if (!selectedLaw || !feedback) {
        return res.status(400).json({ error: 'Law and feedback are required.' });
    }

    try {
        const newFeedback = new Feedback({ law: selectedLaw, feedback });
        await newFeedback.save();
        console.log('Feedback saved:', newFeedback); // Log the saved feedback
        res.status(201).json({ message: 'Feedback submitted successfully' });
    } catch (error) {
        console.error('Error saving feedback:', error);
        res.status(500).json({ error: 'An error occurred while saving feedback' });
    }
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

const mongoose = require('mongoose');

const ProblemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  topic: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Easy'
  },
  leetCodeLink: String,
  youtubeLink: String,
  articleLink: String
});

module.exports = mongoose.model('Problem', ProblemSchema);

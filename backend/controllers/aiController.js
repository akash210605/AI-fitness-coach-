const AIHistory = require('../models/AIHistory');
const User = require('../models/User');
const { OpenAI } = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// @desc    Chat with AI Coach
// @route   POST /api/ai/chat
// @access  Private
const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    let history = await AIHistory.findOne({ user: userId });

    if (!history) {
      history = await AIHistory.create({ user: userId, messages: [] });
    }

    // Add user message to history
    history.messages.push({ role: 'user', content: message });
    
    // Keep only last 10 messages for context window
    const recentMessages = history.messages.slice(-10).map(msg => ({
      role: msg.role,
      content: msg.content
    }));

    const systemPrompt = `You are an expert, supportive AI fitness coach. 
    You are coaching a ${user.age} year old ${user.gender}. 
    Goal: ${user.goalType}. Weight: ${user.weight}kg. Target: ${user.goalWeight}kg. 
    Budget: ${user.monthlyBudget} INR. Diet: ${user.dietPreference}.
    Give concise, realistic, and highly practical advice. Focus on budget Indian foods if asked about diet.`;

    const aiResponse = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview", // or gpt-3.5-turbo
      messages: [
        { role: "system", content: systemPrompt },
        ...recentMessages
      ],
      temperature: 0.7,
      max_tokens: 300
    });

    const reply = aiResponse.choices[0].message.content;

    // Add AI reply to history
    history.messages.push({ role: 'assistant', content: reply });
    await history.save();

    res.status(200).json({ reply });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error communicating with AI coach' });
  }
};

// @desc    Get chat history
// @route   GET /api/ai/history
// @access  Private
const getHistory = async (req, res) => {
  try {
    const history = await AIHistory.findOne({ user: req.user.id });
    res.status(200).json(history ? history.messages : []);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  chatWithAI,
  getHistory
};

const EditorData = require('../models/EditorData');

const saveEditorData = async (req, res) => {
  const { userId, content } = req.body;
  try {
    // Check if editor data exists for the user
    let editorData = await EditorData.findOne({ userId });
    if (editorData) {
      editorData.content = content;
      await editorData.save();
    } else {
      editorData = new EditorData({ userId, content });
      await editorData.save();
    }
    res.status(200).json(editorData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getEditorData = async (req, res) => {
  const { userId } = req.params;
  try {
    const editorData = await EditorData.findOne({ userId });
    if (!editorData) {
      return res.status(404).json({ message: 'No editor data found for this user' });
    }
    res.status(200).json(editorData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { saveEditorData, getEditorData };

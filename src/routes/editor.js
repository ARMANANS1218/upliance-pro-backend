const express = require('express');
const router = express.Router();
const { saveEditorData, getEditorData } = require('../controllers/editorController');

router.post('/', saveEditorData);
router.get('/:userId', getEditorData);

module.exports = router;

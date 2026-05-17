const express = require('express');
const router = express.Router();
const {savetodo,seealltodo} = require('../controller/usercontroller');

router.post('/create',savetodo);

router.get('/seeall',seealltodo);

module.exports = router;
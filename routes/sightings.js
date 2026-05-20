var express = require('express');
var router = express.Router();
const { supabase } = require('../supabaseService.js')


router.get('/', async function(req, res, next) {
  const { data, error } = await supabase
  .from('sightings')
  .select()

  if(error){
    res.status(500).send({error: "Something went wrong :("})
    return
  }

  res.status(200).send(data)
});

module.exports = router;

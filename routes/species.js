var express = require('express');
var router = express.Router();
const { supabase } = require('../supabaseService.js')

router.get('/', async function(req, res, next) {
  const { data, error } = await supabase
  .from('species')
  .select()

  if(error){
    res.status(500).send({error: "Something went wrong :("})
    return
  }

  res.status(200).send(data)
});

router.get('/:id', async function(req, res, next) {
  let returnData = []
  const { data, error } = await supabase
  .from('species')
  .select()
  .eq('ID', req.params.id)

  if(error){
    res.status(500).send({error: "Something went wrong :("})
    return
  }
  returnData = data
  res.status(200).send(data)
});


module.exports = router;

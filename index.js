require('dotenv').config()
const express = require('express');
const app = express();
const port = 3001;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/twitter', (req,res)=>{
res.send('Piyushkumar')
})
app.get('/login',(req,res)=>{
res.send('<h1>Please login at vought international<h1/>')
})
app.get('/help',(req,res)=>{
res.send('<h1>Call for help</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});

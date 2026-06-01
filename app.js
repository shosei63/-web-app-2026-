const express = require('express');
const app = express();

app.use(express.json());

app.use(express.static('public'));

app.post('/api/condition', (req, res) => {

  const { username, mood, comment } = req.body;

  const newCondition = {
    username,
    mood,
    comment
  };

  console.log(newCondition);

  res.json(newCondition);
});

app.get('/api/condition', (req, res) => {

  const conditions = [
    {
      id: 1,
      username: 'suzuki',
      mood: 'happy',
      comment: '今日はよく眠れた'
    }
  ];

  res.json(conditions);
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
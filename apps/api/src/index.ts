import express from 'express';


const app =express()

const PORT = process.env.PORT || 3000

app.get('/api', (req, res) => {
  res.json({ message: 'Hello from the API!' });
});

app.listen(PORT, () => {
  console.log(`API server is running on port ${PORT}`);
}); 

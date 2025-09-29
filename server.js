import express from 'express';
import fs from 'fs';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());


app.post('/add', (req, res) => {
  const newTask = req.body;
  const data = JSON.parse(fs.readFileSync('./src/data/tasks.json'));

  data.push(newTask);

  fs.writeFileSync('./src/data/tasks.json', JSON.stringify(data, null, 2));

  res.json({ success: true, data });
});

app.delete("/delete/:id", (req, res) => {
  const { id } = req.params;
  let data = JSON.parse(fs.readFileSync("./src/data/tasks.json"));

  const filteredData = data.filter(task => task.id != id); 

  fs.writeFileSync("./src/data/tasks.json", JSON.stringify(filteredData, null, 2));

  res.json({ success: true, data: filteredData });
});


app.put("/update/:id", (req, res) => {
  const { id } = req.params;
  const updatedTask = req.body; 

  let data = JSON.parse(fs.readFileSync("./src/data/tasks.json"));

  const newData = data.map(task => {
    if (task.id == id) {
      return { ...task, ...updatedTask }; 
    }
    return task;
  });

  fs.writeFileSync("./src/data/tasks.json", JSON.stringify(newData, null, 2));

  res.json({ success: true, data: newData });
});

app.listen(5000, () => console.log('Server running on port 5000'));

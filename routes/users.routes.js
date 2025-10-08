import { Router } from 'express';
import { users } from '../data/users.data.js';
import bcrypt from 'bcrypt';

const userRouter = Router();

userRouter.get('/', (_req, res) => {
  res.json(users);
});

userRouter.post('/', async (req, res) => {
  const { name, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({
      name,
      password: hashedPassword
    });
    res.status(201).send(users);
  } catch(err) {
    res.status(500).send(err.message);
  }
  

});

userRouter.get('/login', async(req, res) => {
  const { name, password } = req.body;
  const user = users.find(user => user.name == name);

  if (user == null) {
    res.status(400).send('Cannot find user');
  }

  try {
    console.log(password, user.password);
    const valid = await bcrypt.compare(password, user.password);
    console.log('valid ', valid);
    if (valid) {
      res.send('Success');
    } else {
      res.send('Not Allowed');
    }
  } catch(e) {
    res.status(500).send(e.message);
  }

});

export { userRouter };
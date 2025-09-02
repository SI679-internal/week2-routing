import express from 'express';
import {booksRouter} from './routes/books.js';

const app = express();
const port = 6790;

const errorHandler = (err, req, res, next) => {
  const message = `
  ERROR: ${err.message} encountered. 
  Here's a friendly stack trace:
  ${err.stack}
  `;
  res.status(500).send(message);
}

app.use(express.json());
app.use('/books', booksRouter);
app.use(errorHandler);

let _firstName = 'Mark';
let _lastName = 'Newman';

app.route('/person')
  .get((req, res) => {
    console.log(req.body);
    res.send(`${_firstName} ${_lastName}`);
  })
  .post((req, res) => {
    const {firstName, lastName} = req.body;
    if (!firstName) {
      throw new Error('No "firstName" field was found');
    }
    if (!lastName) {
      throw new Error('No "lastName" field was found');
    }
    [_firstName, _lastName] = [firstName, lastName];
    res.sendStatus(200);
  })
  .patch((req, res) => {
    const {firstName, lastName} = req.body;
    _firstName = firstName ? firstName : _firstName;
    _lastName = lastName ? lastName : _lastName;
    res.sendStatus(200);
  });

app.listen(port);
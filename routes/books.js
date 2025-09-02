import express from 'express';

const logger = (req, res, next) => {
  console.log(
    req.method, 
    `/books${req.path}`, 
    req.hostname
  );
  next();
}

const booksRouter = express.Router();

booksRouter.use(logger);

let books = [
  {
    id: 1,
    title: 'Moby Dick', 
    author: 'Herman Melville'
  },
  {
    id: 2,
    title: 'Emma',
    author: 'Jane Austen'
  }
];

booksRouter.get('/', (req, res) => {
  res.json(books); 
});

booksRouter.get('/:id', (req, res) => {
  res.json(books.find(b => Number(b.id) === Number(req.params.id)));
});


const secretKey = 'SI679';

const checkAuth = (req, res, next) => {
  const {authorization} = req.headers;
  if (authorization && secretKey === authorization.split(' ')[1]) {
    next();
  } else {
    res.sendStatus(403);
  }
}

const validateBookParams = (req, res, next) => {
  const {title, author} = req.body;
  if (title && author && title !== '' & author !== '') {
    next();
  } else {
    res.status(400).send('Book data must include non-blank "title" and "author" fields.');
  }
}

booksRouter.post(
  '/', 
  [checkAuth, validateBookParams],
  (req, res) => {
    const {title, author} = req.body;  
    books.push({
      id: String(new Date().getTime()),
      title,
      author
    });
    res.sendStatus(200);
  }
);

booksRouter.delete('/:id', checkAuth, (req, res) => {
  books = books.filter(b => Number(b.id) !== Number(req.params.id));
  res.sendStatus(200);
});

booksRouter.patch('/:id',  (req, res) => {
  console.log('patching.')
  books = books.map(b => {
    if (Number(b.id) === Number(req.params.id)) {
      return {
        ...b,
        title: req.body.title ?? b.title,
        author: req.body.author ?? b.author
      }
    } else {
      return b
    }
  });
  res.sendStatus(200);
});

export { booksRouter };

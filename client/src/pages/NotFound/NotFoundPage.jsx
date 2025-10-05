import React from 'react';
import { Link } from 'react-router-dom';
import classes from './NotFound.module.css'
const NotFoundPage = () => {
  return (
    <div className={classes.container}>
      <h1>404</h1>
      <h3>Page not found</h3>
      <p>
        <Link to="/">Go back to Home</Link>
      </p>
      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corporis blanditiis sapiente ratione natus voluptate doloribus voluptas nisi fuga numquam tenetur, tempora possimus delectus dolore ab necessitatibus illo dolores, facere earum.
      </p>
    </div>
  );
};

export default NotFoundPage;

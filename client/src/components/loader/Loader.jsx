import React from 'react';
import ClipLoader from 'react-spinners/ClipLoader';
import classes from './Loader.module.css';

function Loader() {
  return (
    <div className={classes.loaderContainer}>
      <ClipLoader color="lightgreen" size={50} className={classes.clipLoader} />
    </div>
  );
}

export default Loader;
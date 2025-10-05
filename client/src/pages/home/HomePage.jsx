import React, { useEffect, useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import Carousal from '../../components/carousel/Carousal';
import Loader from '../../components/loader/Loader';
import classes  from "./HomePage.module.css";
const HomePage = () => {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => setLoading(false), 5000 )
  }, [])

    return(
    <div className={classes.home_container}>
      {loading? <Loader/>: <Carousal />}
      {/* This is where the child pages will render */}
      <Outlet />
    </div>
  );
};

export default HomePage;

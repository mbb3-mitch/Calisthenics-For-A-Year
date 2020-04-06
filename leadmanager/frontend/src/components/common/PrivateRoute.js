import React from 'react';
import { Route, Redirect } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PrivateRoute = ({ component: Component, ...rest }) => {
  const auth = useSelector((state) => state.auth);

  return (
    <Route
      {...rest}
      render={(props) => {
        if (!auth.isAuthenticated) {
          if (auth.isLoading || auth.token) {
            // TODO: CREATE LOADING MASK
            return <h2>Loading...</h2>;
          }
          return <Redirect to="/login" />;
        }
        // eslint-disable-next-line react/jsx-props-no-spreading
        return <Component {...props} />;
      }}
    />
  );
};

export default PrivateRoute;

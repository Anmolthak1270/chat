import React from 'react'
import { Route } from 'react-router-dom'
export default function PrivateRoute(props) {
  return (
    <div>
      <Route path= { props.path } Component={this.props.Component} />
    </div>
  )
}


// import React from 'react';
// import { Navigate } from 'react-router-dom';

// export default function PrivateRoute({ element, isAuthenticated, ...rest }) {
//   return isAuthenticated ? element : <Navigate to="/login" />;
// }

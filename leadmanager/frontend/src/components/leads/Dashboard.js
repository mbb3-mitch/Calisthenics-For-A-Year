import React, { Fragment } from 'react';
import Form from './Form';
import Leads from './Leads';

import Header from '../layout/Header';

export default function Dashboard() {
  return (
    <Fragment>
      <div className="container">
        <Header />
        <Form />
        <Leads />
      </div>
    </Fragment>
  );
}

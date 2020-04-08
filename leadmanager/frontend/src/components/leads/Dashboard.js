import React from 'react';
import { Row, Col } from 'reactstrap';
import Form from './Form';
import Leads from './Leads';

import Header from '../layout/Header';
import SkillForm from '../D3/SkillTree/SkillForm';

export default function Dashboard() {
  return (
    <>
      <Header />
      <div className="container" style={{'marginTop': '100px'}}>
        <Row className="">
          <Col>
            {' '}
            <Form />
          </Col>
          <Col>
            {' '}
            <Leads />
          </Col>
        </Row>        <Row className="">
          <Col>
            <SkillForm />
          </Col>
        </Row>
        <Row>            <Leads />
        </Row>
      </div>
    </>
  );
}

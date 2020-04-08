import React from 'react';
import { Row, Col } from 'reactstrap';
import Form from './Form';
import Leads from './Leads';
import Skills from './Skills';

import Header from '../layout/Header';
import TestSkillForm from '../D3/SkillTree/TestSkillForm';

export default function Dashboard() {
  return (
    <>
      <Header />
      <div className="container" style={{ marginTop: '100px' }}>
        <Row className="">
          <Col>
            {' '}
            <Form />
          </Col>
          <Col>
            {' '}
            <Leads />
          </Col>
        </Row>{' '}
        <Row className="">
          <Col>
            <TestSkillForm />
          </Col>
        </Row>
        <Row>
          {' '}
          <Skills />
        </Row>
      </div>
    </>
  );
}

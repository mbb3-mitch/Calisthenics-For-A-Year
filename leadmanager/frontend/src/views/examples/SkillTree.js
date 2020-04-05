import React from 'react';

// reactstrap components
import { Container, Row, Col } from 'reactstrap';

// core components
import DangerNavbar from '../../components/Navbars/DangerNavbar.js';
import FooterWhite from '../../components/Footers/FooterWhite.js';
import SkillTree from '../../components/D3/SkillTree/SkillTree.js';

import Progressions from '../../data/Progressions.js';

function Discover() {
  document.documentElement.classList.remove('nav-open');
  React.useEffect(() => {
    document.body.classList.add('discover');
    window.scrollTo(0, 0);
    document.body.scrollTop = 0;
    return function cleanup() {
      document.body.classList.remove('discover');
    };
  });
  return (
    <>
      <DangerNavbar />
      <div className="wrapper">
        <div className="wrapper">
          <div className="main">
            <div className="section">
              <Container>
                <Row>
                  <Col className="ml-auto mr-auto text-center" md="12" xs="12">
                    <SkillTree data={Progressions} />
                  </Col>
                </Row>
              </Container>
            </div>
          </div>
        </div>
      </div>
      <FooterWhite />
    </>
  );
}

export default Discover;

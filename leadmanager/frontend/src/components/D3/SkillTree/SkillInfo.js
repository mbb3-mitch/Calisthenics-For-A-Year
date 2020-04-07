import React from 'react';
import { Col, Nav, NavItem, NavLink, Row, TabContent, TabPane } from 'reactstrap';

function SkillInfo() {
  const [vTabs, setVTabs] = React.useState(1);
  const navLinkClass = (index) => (`skill-info-link ${vTabs === index ? 'active': ''}`);
  return (
    <Row className="skill-info-section">
      <iframe
        className="ml-auto mr-auto mb-2"
        title="modal-video"
        width="560"
        height="315"
        src="https://www.youtube.com/embed/mNBYfyEbCeA"
        frameBorder="0"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
      <Col className="my-auto skill-info">
        <Row>
          <Col md="4" sm="4" xs="6" className="my-auto">
            <div className="nav-tabs-navigation">
              <div className="nav-tabs-wrapper">
                <Nav className="flex-column nav-stacked" role="tablist" tabs>
                  <NavItem>
                    <NavLink
                      className={navLinkClass(1)}
                      onClick={() => {
                        setVTabs(1);
                      }}
                    >
                      <span className="link-inner">Info</span>
                    </NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink
                      className={navLinkClass(2)}
                      onClick={() => {
                        setVTabs(2);
                      }}
                    >
                      <span className="link-inner">Description</span>
                    </NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink
                      className={navLinkClass(3)}
                      onClick={() => {
                        setVTabs(3);
                      }}
                    >
                      <span className="link-inner">Concept</span>
                    </NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink
                      className={navLinkClass(4)}
                      onClick={() => {
                        setVTabs(4);
                      }}
                    >
                      <span className="link-inner">Support</span>
                    </NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink
                      className={navLinkClass(5)}
                      onClick={() => {
                        setVTabs(5);
                      }}
                    >
                      <span className="link-inner">Extra</span>
                    </NavLink>
                  </NavItem>
                </Nav>
              </div>
            </div>
          </Col>
          <Col md="8" sm="8" xs="6" className="my-auto">
            {/* Tab panes */}
            <TabContent activeTab={`vTabs${  vTabs}`}>
              <TabPane tabId="vTabs1">
                <p>
                  Larger, yet dramatically thinner. More powerful, but remarkably power efficient.
                  With a smooth metal surface that seamlessly meets the new Retina HD display.
                </p>
                <p>
                  It’s one continuous form where hardware and software function in perfect unison,
                  creating a new generation of phone that's better by any measure.
                </p>
              </TabPane>
              <TabPane tabId="vTabs2">
                <p>
                  The first thing you notice when you hold the phone is how great it feels in your
                  hand. The cover glass curves down around the sides to meet the anodized aluminum
                  enclosure in a remarkable, simplified design.
                </p>
                <p>
                  There are no distinct edges. No gaps. Just a smooth, seamless bond of metal and
                  glass that feels like one continuous surface.
                </p>
              </TabPane>
              <TabPane tabId="vTabs3">
                <p>
                  It’s one continuous form where hardware and software function in perfect unison,
                  creating a new generation of phone that's better by any measure.
                </p>
                <p>
                  Larger, yet dramatically thinner. More powerful, but remarkably power efficient.
                  With a smooth metal surface that seamlessly meets the new Retina HD display.
                </p>
              </TabPane>
              <TabPane tabId="vTabs4">
                <p>
                  From the seamless transition of glass and metal to the streamlined profile, every
                  detail was carefully considered to enhance your experience. So while its display
                  is larger, the phone feels just right.
                </p>
                <p>
                  It’s one continuous form where hardware and software function in perfect unison,
                  creating a new generation of phone that's better by any measure.
                </p>
              </TabPane>
              <TabPane tabId="vTabs5">
                <p>
                  It’s one continuous form where hardware and software function in perfect unison,
                  creating a new generation of phone that's better by any measure.
                </p>
                <p>
                  Larger, yet dramatically thinner. More powerful, but remarkably power efficient.
                  With a smooth metal surface that seamlessly meets the new Retina HD display.
                </p>
              </TabPane>
            </TabContent>
          </Col>
        </Row>
      </Col>
    </Row>
  );
}

export default SkillInfo;

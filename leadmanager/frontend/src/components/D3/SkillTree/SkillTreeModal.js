import React from 'react';
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardTitle,
  Col,
  Modal,
  Row,
} from 'reactstrap';

function SkillTreeModal(props) {
  const { isOpen, toggle, data = {} } = props;
  return (
    <Modal isOpen={isOpen} toggle={() => toggle(false)} size="xl">
      <div className="modal-header no-border-header">
        <button className="close" type="button" onClick={() => toggle(false)}>
          ×
        </button>
        <h2 className="title"> {data.name}</h2>
      </div>
      <div className="modal-body">
        <Row>
          <iframe
            className="ml-auto"
            title="modal-video"
            width="560"
            height="315"
            src="https://www.youtube.com/embed/mNBYfyEbCeA"
            frameBorder="0"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <Col className="mr-auto" md="4">
            <Card className="card-plain">
              <CardBody>
                <h6 className="card-category">Technology</h6>
                <a href="#pablo" onClick={(e) => e.preventDefault()}>
                  <CardTitle tag="h3">The need of a great product</CardTitle>
                </a>
                <p className="card-description">
                  Artificial intelligence-focused investment funds are a dime a dozen these days.
                  Everyone knows there’s money to be made from AI, but to capture value, good VCs
                  know they need to back products and not technologies.
                </p>
                <CardFooter>
                  <Button
                    className="btn-neutral mr-1"
                    color="link"
                    href="#pablo"
                    onClick={(e) => e.preventDefault()}
                  >
                    <i className="fa fa-book mr-1" />
                    Read More
                  </Button>
                  <Button
                    className="btn-just-icon btn-neutral mr-1"
                    color="link"
                    href="#pablo"
                    onClick={(e) => e.preventDefault()}
                  >
                    <i className="fa fa-apple" />
                  </Button>
                  <Button
                    className="btn-just-icon btn-neutral mr-1"
                    color="link"
                    href="#pablo"
                    onClick={(e) => e.preventDefault()}
                  >
                    <i className="fa fa-android" />
                  </Button>
                  <Button
                    className="btn-just-icon btn-neutral"
                    color="link"
                    href="#pablo"
                    onClick={(e) => e.preventDefault()}
                  >
                    <i className="fa fa-windows" />
                  </Button>
                </CardFooter>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </div>
      <div className="modal-footer">
        <Button className="btn-link" color="primary" type="button" onClick={() => toggle(false)}>
          Okay
        </Button>
      </div>
    </Modal>
  );
}
export default SkillTreeModal;

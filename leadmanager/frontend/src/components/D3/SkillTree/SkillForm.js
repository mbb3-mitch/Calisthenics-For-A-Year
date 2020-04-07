import React from 'react';
import {
  Button,
  Col,
  Container,
  FormGroup,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  Label,
  Nav,
  NavItem,
  NavLink,
  Row,
  TabContent,
  TabPane,
} from 'reactstrap';
import ImageUpload from '../../CustomUpload/ImageUpload';
import TagsInput from 'react-tagsinput';

function SkillForm() {
  const [musclesUsed, setMusclesUsed] = React.useState([
    'Biceps',
    'Bicep femoris',
    'Deltoid',
    'Gluteus maximus',
    'Latissimus dorsi',
    'Soleus',
    'Supraspinatus',
    'Trapezius',
    'Tibials anterior',
    'Lateralis',
    'Wrist extensors',
  ]);
  const [associatedInjuries, setAssociatedInjuries] = React.useState([
    'Torn ligaments/ tendons in arms',
    'Wrist injury',
    'Shoulder injury',
    'Elbow injury',
  ]);
  const [otherNames, setOtherNames] = React.useState(['Alias 1', ' Alias 2']);
  return (
    <Row className="skill-info-form">
      <div>
        <Row>
          <Col md="5" sm="5">
            <h6>&nbsp;</h6>
            <ImageUpload />
            <FormGroup>
              <h6>
                Video URL <span className="icon-danger">*</span>
              </h6>
              <Input
                className="border-input"
                placeholder="https://example.com/?video=abc123"
                type="text"
              />
            </FormGroup>
          </Col>
          <Col md="7" sm="7">
            <FormGroup>
              <h6>Description</h6>
              <Input
                className="textarea-limited"
                maxLength="400"
                placeholder="This is a textarea limited to 150 characters."
                rows="3"
                type="textarea"
              />
              <h5>
                <small>
                  <span className="pull-right" id="textarea-limited-message">
                    150 characters left
                  </span>
                </small>
              </h5>
            </FormGroup>

            <h6>Muscles Used</h6>
            <div id="musclesUsed">
              <TagsInput
                onlyUnique
                onChange={(value) => setMusclesUsed(value)}
                tagProps={{
                  className: 'react-tagsinput-tag badge-success',
                }}
                inputProps={{ placeholder: 'Add muscle' }}
                value={musclesUsed}
              />
            </div>
            <h6>Associated Injuries</h6>
            <div id="associated-injuries">
              <TagsInput
                onlyUnique
                onChange={(value) => setAssociatedInjuries(value)}
                tagProps={{
                  className: 'react-tagsinput-tag badge-danger',
                  placeholder: 'Add an injury',
                }}
                inputProps={{ placeholder: 'Add injury' }}
                value={associatedInjuries}
              />
            </div>
            <h6>Other names</h6>
            <div id="other-names">
              <TagsInput
                placeholder="Add an alias"
                onlyUnique
                onChange={(value) => setOtherNames(value)}
                tagProps={{
                  className: 'react-tagsinput-tag badge-success',
                }}
                inputProps={{ placeholder: 'Add alias' }}
                value={otherNames}
              />
            </div>
          </Col>
        </Row>
        <Row className="buttons-row">
          <Col md="4" sm="4">
            <Button block className="btn-round" color="danger" outline type="reset">
              Cancel
            </Button>
          </Col>
          <Col md="4" sm="4">
            <Button block className="btn-round" color="primary" outline type="submit">
              Save
            </Button>
          </Col>
          <Col md="4" sm="4">
            <Button block className="btn-round" color="primary" type="submit">
              Save &amp; Publish
            </Button>
          </Col>
        </Row>
      </div>
    </Row>
  );
}

export default SkillForm;

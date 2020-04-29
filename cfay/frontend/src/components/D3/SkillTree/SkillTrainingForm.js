import React from 'react';
import { useDispatch } from 'react-redux';
import { Button, Col, FormGroup, Input, Row } from 'reactstrap';
import Form from 'reactstrap/es/Form';
import { addSkill } from '../../../actions/skills';
import ImageUpload from '../../CustomUpload/ImageUpload';
import TagsInput from 'react-tagsinput';

function SkillForm(props = {}) {
  const { data = {} } = props;
  const { name = '', skillID = '', id } = data;
  const [_tngName, settngName] = React.useState(`${name} ${new Date().toDateString()}`);
  const [_tngNote, settngNote] = React.useState('');
  const [_videoURL, setVideoURL] = React.useState('');
  const [_tngReps, settngReps] = React.useState(0);
  const [_tngDuration, settngDuration] = React.useState('0:00');
  const [_skillID, setSkillID] = React.useState(skillID);
  const [_imageFile, setImageFile] = React.useState(null);
  const dispatch = useDispatch();

  const onSubmit = (e) => {
    e.preventDefault();
    const skillPayload = {
      id,
      tngNote: _tngNote,
      videoURL: _videoURL,
      tngName: _tngName,
      skillID: _skillID,
    };
    dispatch(addSkill(skillPayload));
  };
  return (
    <Row className="skill-info-form">
      <Form onSubmit={onSubmit}>
        <h3 className="title">Add workout</h3>
        <Row>
          <Col md="7" sm="7">
            <FormGroup className="invisible">
              <h6>
                Skill ID <span className="icon-danger">*</span>
              </h6>
              <Input
                className="border-input"
                placeholder="tngName"
                type="text"
                onChange={(e) => setSkillID(e.target.value)}
                value={_skillID}
              />
            </FormGroup>
            <FormGroup>
              <h6>
                Workout Name<span className="icon-danger"></span>
              </h6>
              <Input
                className="border-input"
                placeholder="Give your workout a name"
                type="text"
                onChange={(e) => settngName(e.target.value)}
                value={_tngName}
              />
            </FormGroup>
            <FormGroup>
              <h6>How did it go?</h6>
              <Input
                className="textarea-limited"
                maxLength="400"
                placeholder="Add a note"
                rows="2"
                type="textarea"
                onChange={(e) => settngNote(e.target.value)}
                value={_tngNote}
              />
            </FormGroup>
            <FormGroup>
              <h6 title="Must be https:// protocol">
                Video URL <span className="icon-danger">*</span>
              </h6>
              <Input
                className="border-input"
                placeholder="https://example.com/?video=abc123"
                type="url"
                /* eslint-disable-next-line max-len */
                pattern="https:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)"
                onChange={(e) => setVideoURL(e.target.value)}
                value={_videoURL}
              />
            </FormGroup>
            <Row>
              <Col>
                <h6>Reps</h6>
                <div id="category-input">
                  <Input
                    className="border-input"
                    placeholder="How many reps did you do?"
                    type="number"
                    value={_tngReps}
                    onChange={(e) => settngReps(e.target.value)}
                  />
                </div>
              </Col>
              <Col>
                <h6>Duration</h6>
                <div id="difficulty-input">
                  <Input
                    className="border-input"
                    placeholder="Give your workout a name"
                    type="text"
                    value={_tngDuration}
                    onChange={(e) => settngDuration(e.target.value)}
                  />
                </div>
              </Col>
            </Row>
          </Col>
          <Col md="5" sm="5">
            <h6>&nbsp;</h6>
            <ImageUpload
              imageFile={_imageFile}
              onChange={(file) => {
                setImageFile(file);
              }}
            />
          </Col>
        </Row>
        <Row className="buttons-row">
          <Col></Col>
          <Col>
            <Button block className="btn-round" color="primary" type="submit">
              Add workout
            </Button>
          </Col>
          <Col></Col>
        </Row>
      </Form>
    </Row>
  );
}

export default SkillForm;

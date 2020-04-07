import React from 'react';
import {
  Button,
  Modal,
  Row,
} from 'reactstrap';
import SkillInfo from './SkillInfo';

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
          <SkillInfo />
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

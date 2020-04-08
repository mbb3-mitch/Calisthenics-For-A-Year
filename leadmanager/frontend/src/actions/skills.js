import axios from 'axios';
import { createMessage, returnErrors } from './messages';
import { tokenConfig } from './auth';

import { GET_SKILLS, DELETE_SKILL, ADD_SKILL } from './types';

// GET SKILLS
export const getSkills = () => (dispatch, getState) => {
  axios
    .get('/api/skills/', tokenConfig(getState))
    .then((res) => {
      dispatch({
        type: GET_SKILLS,
        payload: res.data,
      });
    })
    .catch((err) => dispatch(returnErrors(err.response.data, err.response.status)));
};

// DELETE SKILL
export const deleteSkill = (id) => (dispatch, getState) => {
  axios
    .delete(`/api/skills/${id}/`, tokenConfig(getState))
    .then((res) => {
      dispatch(createMessage({ deleteSkill: 'Skill Deleted' }));
      dispatch({
        type: DELETE_SKILL,
        payload: id,
      });
    })
    .catch((err) => console.log(err));
};

// ADD SKILL
export const addSkill = (skill) => (dispatch, getState) => {
  axios
    .post('/api/skills/', skill, tokenConfig(getState))
    .then((res) => {
      dispatch(createMessage({ addSkill: 'Skill Added' }));
      dispatch({
        type: ADD_SKILL,
        payload: res.data,
      });
    })
    .catch((err) => dispatch(returnErrors(err.response.data, err.response.status)));
};

import { GET_SKILLS, DELETE_SKILL, ADD_SKILL } from '../actions/types';

const initialState = {
  skills: [],
};

export default function (state = initialState, action) {
  switch (action.type) {
    case GET_SKILLS:
      return {
        ...state,
        skills: action.payload,
      };
    case DELETE_SKILL:
      return {
        ...state,
        skills: state.skills.filter((skill) => skill.id !== action.payload),
      };
    case ADD_SKILL:
      return {
        ...state,
        skills: [...state.skills, action.payload],
      };

    default:
      return state;
  }
}

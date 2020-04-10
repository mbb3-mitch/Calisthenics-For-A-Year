import { combineReducers } from 'redux';
import skills from './skills';
import errors from './errors';
import messages from './messages';
import auth from './auth';

export default combineReducers({
  errors,
  messages,
  auth,
  skills,
});

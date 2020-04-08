import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import _ from 'lodash';
import { getSkills, deleteSkill } from '../../actions/skills';

function Skills() {
  const skills = useSelector((state) => _.get(state, 'skills.skills', []));
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getSkills());
  }, []);

  return (
    <>
      <h2>Skills</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>identifier</th>
            <th>name</th>
            <th>difficulty</th>
            <th>category</th>
            <th>description</th>
            <th>video_url</th>
            <th>muscles_used</th>
            <th>related_injuries</th>
            <th>other_names</th>
            <th>owner</th>
            <th>created_at</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {skills.map((skill) => (
            <tr key={skill.id}>
              <td>{skill.skill_id}</td>
              <td>{skill.name}</td>
              <td>{skill.difficulty}</td>
              <td>{skill.category}</td>
              <td>{skill.description}</td>
              <td>{skill.video_url}</td>
              <td>{skill.muscles_used.join(', ')}</td>
              <td>{skill.related_injuries.join(', ')}</td>
              <td>{skill.other_names.join(', ')}</td>
              <td>{skill.owner}</td>
              <td>{skill.created_at}</td>
              <td>
                <button
                  onClick={() => dispatch(deleteSkill(skill.id))}
                  type="button"
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Skills;

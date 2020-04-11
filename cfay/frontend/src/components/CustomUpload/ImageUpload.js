import React, { useEffect } from 'react';
// used for making the prop types of this component
import PropTypes from 'prop-types';

import { Button } from 'reactstrap';

import defaultImage from '../../assets/img/image_placeholder.jpg';
import defaultAvatar from '../../assets/img/placeholder.jpg';

function ImageUpload(props) {
  const { avatar, onChange, imageFile = null } = props;
  const [file, setFile] = React.useState(imageFile);
  const [imagePreviewUrl, setImagePreviewUrl] = React.useState(
    avatar ? defaultAvatar : defaultImage,
  );
  const fileInput = React.createRef();
  const handleImageChange = (e) => {
    e.preventDefault();
    const reader = new FileReader();
    const _file = e.target.files[0];
    reader.onloadend = () => {
      setFile(_file);
      setImagePreviewUrl(reader.result);
    };
    reader.readAsDataURL(_file);
  };
  // const handleSubmit = e => {
  // e.preventDefault();
  // this.state.file is the file/image uploaded
  // in this function you can save the image (this.state.file) on form submit
  // you have to call it yourself
  // };
  const handleClick = () => {
    fileInput.current.click();
  };
  const handleRemove = () => {
    setFile(null);
    setImagePreviewUrl(props.avatar ? defaultAvatar : defaultImage);
    fileInput.current.value = null;
  };

  useEffect(() => {
    onChange(file);
  }, [file, onChange]);
  return (
    <div className="fileinput text-center">
      <input type="file" onChange={handleImageChange} ref={fileInput} />
      <div className={`thumbnail${avatar ? ' img-circle' : ''}`}>
        <img src={imagePreviewUrl} alt="..." />
      </div>
      <div>
        {file === null ? (
          <Button className="btn-round" color="default" outline onClick={handleClick}>
            {avatar ? 'Add Photo' : 'Select image'}
          </Button>
        ) : (
          <span>
            <Button className="btn-round" outline color="default" onClick={handleClick}>
              Change
            </Button>
            {avatar ? <br /> : null}
            <Button color="danger" className="btn-round btn-link" onClick={handleRemove}>
              <i className="fa fa-times" />
              Remove
            </Button>
          </span>
        )}
      </div>
    </div>
  );
}

ImageUpload.propTypes = {
  avatar: PropTypes.bool,
  onChange: PropTypes.func,
};
ImageUpload.defaultProps = {
  avatar: false,
  onChange: () => {},
};

export default ImageUpload;

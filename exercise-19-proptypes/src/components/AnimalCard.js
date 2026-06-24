import React from 'react';
import PropTypes from 'prop-types';

export default function AnimalCard({name, scientificName, size, diet, additional}) {
  const showAdditionalData = () => {
    const alertInformation = Object.entries(additional)
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n');
    alert(alertInformation);
  };

  return (
    <div>
      <h2>{name}</h2>
      <h3>{scientificName}</h3>
      <p>Size: {size}kg</p>
      <p>Diet: {diet.join(', ')}</p>
      <button onClick={showAdditionalData}>More Info</button>
    </div>
  );
}

AnimalCard.propTypes = {
  additional: PropTypes.shape({
    link: PropTypes.string,
    notes: PropTypes.string
  }),
  diet: PropTypes.arrayOf(PropTypes.string).isRequired,
  name: PropTypes.string.isRequired,
  scientificName: PropTypes.string.isRequired,
  size: PropTypes.number.isRequired
};

AnimalCard.defaultProps = {
  additional: { notes: 'No Additional Information' }
};

import React from 'react'

import Pet from './Pet'

class PetBrowser extends React.Component {


displayPets = () => {
  return this.props.pets.map((pet, index) => 
  <Pet pet={pet} key={index} onAdoptPet={this.props.onAdoptPet} />)
}

  render() {
    return (
    <div className="ui cards" >{this.displayPets()}</div>
    )}
}

export default PetBrowser

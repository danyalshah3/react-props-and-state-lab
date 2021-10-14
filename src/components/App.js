import React from 'react'

import Filters from './Filters'
import PetBrowser from './PetBrowser'

class App extends React.Component {
  constructor() {
    super()

    this.state = {
      pets: [],
      filters: {
        type: 'all'
      }
    }
  }

  onFindPetsClick = () => {
    let url = '/api/pets'

    if (this.state.filters.type !== 'all'){
      url += `?type=${this.state.filters.type}`
    }
    fetch(url)
    .then(res => res.json())
    .then(pets => this.setState({pets}))
  }

  onChangeType = (e) => {
    this.setState({
    filters: {
      ...this.state.filter,
      type: e
    }
    })
  }

  onAdoptPet = (petId) => {
    // const pets = this.state.pets.map(pet => console.log(pet))
  // find a particular pet by its pet id
  // change the adopted status of one pet
  const changePet = this.state.pets.find(pet => pet.id === petId)
  console.log(changePet)
    changePet.isAdopted = true
  //  
  }


  render() {
    return (
      <div className="ui container">
        <header>
          <h1 className="ui dividing header">React Animal Shelter</h1>
        </header>
        <div className="ui container">
          <div className="ui grid">
            <div className="four wide column"> 
              <Filters filters={this.state.filters} onChangeType={() => this.onChangeType()} onFindPetsClick={() => this.onFindPetsClick()}/>
            </div>
            <div className="twelve wide column">
              <PetBrowser pets={this.state.pets} onAdoptPet={this.onAdoptPet} />
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default App

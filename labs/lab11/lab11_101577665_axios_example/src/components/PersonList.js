
import React, { Component } from 'react';
import axios from 'axios';
import { Card, Button, Row, Col } from 'react-bootstrap';

class PersonList extends Component {

  // Store users and application state
  state = {
    persons: [],
    loading: true,
    error: null,
    expandedPerson: null
  };

  // Retrieve users when the component loads
  componentDidMount() {

    axios.get('https://randomuser.me/api/?results=10')

      .then(res => {

        console.log(res.data);

        // Get the array of users from the API response
        const persons = res.data.results;

        // Update the state with the retrieved users
        this.setState({
          persons: persons,
          loading: false
        });

      })

      .catch(err => {

        console.log('Error retrieving users:', err);

        this.setState({
          error: 'Unable to load users. Please try again.',
          loading: false
        });

      });
  }

  // Show or hide additional user information
  handleDetails = (personId) => {

    this.setState(prevState => ({
      expandedPerson:
        prevState.expandedPerson === personId
          ? null
          : personId
    }));

  };

  // Reusable method for displaying information rows
  renderInfo(label, value) {

    return (
      <Row className="info-row">

        <Col xs={5} className="info-label">
          {label}:
        </Col>

        <Col xs={7} className="info-value">
          {value || 'N/A'}
        </Col>

      </Row>
    );

  }

  // Display the user list
  render() {

    const {
      persons,
      loading,
      error,
      expandedPerson
    } = this.state;

    // Loading message
    if (loading) {
      return (
        <div className="text-center mt-5">
          <h4>Loading users...</h4>
        </div>
      );
    }

    // Error message
    if (error) {
      return (
        <div className="alert alert-danger mt-4">
          {error}
        </div>
      );
    }

    return (

      <div className="container mt-4">

        {/* Main heading */}
        <div className="user-list-heading">
          User List
        </div>

        {/* Display each user */}
        {persons.map(person => (

          <Card
            className="person-card mb-3"
            key={person.login.uuid}
          >

            {/* User name and unique ID at the top */}
            <Card.Header className="person-card-header">

              {person.name.title} {person.name.first} {person.name.last}
              {' - '}
              {person.login.uuid}

            </Card.Header>

            <Card.Body>

              <Row>

                {/* Left side: Picture and Details button */}
                <Col
                  xs={12}
                  md={3}
                  className="person-image-column"
                >

                  <img
                    src={person.picture.large}
                    alt={`${person.name.first} ${person.name.last}`}
                    className="person-image"
                  />

                  <Button
                    variant="primary"
                    size="sm"
                    className="details-button"
                    onClick={() =>
                      this.handleDetails(person.login.uuid)
                    }
                  >

                    {expandedPerson === person.login.uuid
                      ? 'Hide Details'
                      : 'Details'}

                  </Button>

                </Col>

                {/* Right side: User information */}
                <Col
                  xs={12}
                  md={9}
                  className="person-info"
                >

                  {/* 1. Username */}
                  {this.renderInfo(
                    'Username',
                    person.login.username
                  )}

                  {/* 2. Gender */}
                  {this.renderInfo(
                    'Gender',
                    person.gender
                  )}

                  {/* 3. Timezone Description */}
                  {this.renderInfo(
                    'Timezone Description',
                    person.location.timezone.description
                  )}

                  {/* 4. Address */}
                  {this.renderInfo(
                    'Address',
                    `${person.location.street.number} ${person.location.street.name}, ${person.location.city}, ${person.location.state}, ${person.location.country}`
                  )}

                  {/* 5. Email */}
                  {this.renderInfo(
                    'Email',
                    person.email
                  )}

                  {/* 6. Date of Birth and Age */}
                  {this.renderInfo(
                    'Date of Birth (Age)',
                    `${new Date(person.dob.date).toLocaleDateString()} (${person.dob.age})`
                  )}

                  {/* 7. Registered Date */}
                  {this.renderInfo(
                    'Registered Date',
                    new Date(person.registered.date).toLocaleDateString()
                  )}

                  {/* 8. Phone Number */}
                  {this.renderInfo(
                    'Phone Number',
                    person.phone
                  )}

                  {/* 9. Cell Number */}
                  {this.renderInfo(
                    'Cell Number',
                    person.cell
                  )}

                  {/* Additional information shown when Details is clicked */}
                  {expandedPerson === person.login.uuid && (

                    <div className="additional-details">

                      <h6>Additional Details</h6>

                      {this.renderInfo(
                        'UUID',
                        person.login.uuid
                      )}

                      {this.renderInfo(
                        'Nationality',
                        person.nat
                      )}

                      {this.renderInfo(
                        'Postal Code',
                        person.location.postcode
                      )}

                      {this.renderInfo(
                        'Street Number',
                        person.location.street.number
                      )}

                      {this.renderInfo(
                        'Street Name',
                        person.location.street.name
                      )}

                      {this.renderInfo(
                        'Timezone Offset',
                        person.location.timezone.offset
                      )}

                    </div>

                  )}

                </Col>

              </Row>

            </Card.Body>

          </Card>

        ))}

      </div>

    );

  }
}

export default PersonList;

import React, { Component } from 'react'

export default class Appointments extends Component {
  constructor(props) {
    super(props)
    this.customersArray = props.customers
    console.log(props) // This should be an object
    console.log(this.customersArray) // This should be our customers array
  }

  render() {
    return (
      <div className="appointmentsSection">
        <h2>Appointments</h2>
        <table className="appointmentsTable">
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Appointment Time</th>
            </tr>
          </thead>
          <tbody>
            {this.customersArray.map((customer, index) => (
              <tr key={index}>
                <td>{customer.firstName}</td>
                <td>{customer.lastName}</td>
                <td>{customer.appointmentTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
}

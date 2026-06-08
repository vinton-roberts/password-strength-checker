//Prompt: Write me a React class component that fetches a list of users from an API and displays their names.

//1. More code
//2. this is confusing
//3. Memory leak risk
//4. Harder to reuse
//5. Harder to test - Class components carry internal state and lifecycle methods that make unit testing more complex.


import React, { Component } from "react";

class UsersList extends Component {
  constructor(props) {
    super(props);

    this.state = {
      users: [],
      loading: true,
      error: "",
    };
  }

  componentDidMount() {
    this.fetchUsers();
  }

  async fetchUsers() {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();

      this.setState({
        users: data,
        loading: false,
      });
    } catch (error) {
      this.setState({
        error: error.message || "Something went wrong",
        loading: false,
      });
    }
  }

  render() {
    const { users, loading, error } = this.state;

    if (loading) {
      return <p>Loading users...</p>;
    }

    if (error) {
      return <p>{error}</p>;
    }

    return (
      <div>
        <h2>Users</h2>

        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <ul>
            {users.map((user) => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}

export default UsersList;
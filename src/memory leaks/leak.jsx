

componentDidMount() {
  this.fetchUsers();
}

async fetchUsers() {
  const data = await fetch("/api/users");
  this.setState({ users: data }); // problem is here
}

//Error: "Can't perform a React state update on an unmounted component."










class User {
  constructor(id, username, email) {
    this.id = id;
    this.username = username;
    this.email = email;
  }

  static fromRow(row) {
    return new User(row.id, row.username, row.email);
  }
}

module.exports = User;
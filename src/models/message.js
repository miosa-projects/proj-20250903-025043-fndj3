class Message {
  constructor(id, userId, username, content, fileUrl, reactions, createdAt) {
    this.id = id;
    this.userId = userId;
    this.username = username;
    this.content = content;
    this.fileUrl = fileUrl;
    this.reactions = reactions || {};
    this.createdAt = createdAt;
  }

  static fromRow(row) {
    return new Message(
      row.id,
      row.user_id,
      row.username,
      row.content,
      row.file_url,
      row.reactions,
      row.created_at
    );
  }
}

module.exports = Message;
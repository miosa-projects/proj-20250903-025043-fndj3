const { pool } = require('../config/db');

const onlineUsers = new Map();

const handleSocketEvents = (io) => {
  io.on('connection', (socket) => {
    const userId = socket.user.id;
    onlineUsers.set(userId, socket.id);

    // Notify others that user is online
    socket.broadcast.emit('user_online', { userId });

    // Join user to general room
    socket.join('general');

    // Handle typing indicator
    socket.on('typing', ({ isTyping }) => {
      socket.to('general').emit('user_typing', { userId, isTyping });
    });

    // Handle message
    socket.on('send_message', async (data) => {
      const { content, fileUrl } = data;
      try {
        const { rows } = await pool.query(
          'INSERT INTO messages (user_id, content, file_url) VALUES ($1, $2, $3) RETURNING id, created_at',
          [userId, content, fileUrl]
        );
        const message = {
          id: rows[0].id,
          content,
          file_url: fileUrl,
          created_at: rows[0].created_at,
          user_id: userId,
          username: socket.user.username,
          reactions: {},
        };
        io.to('general').emit('new_message', message);
      } catch (err) {
        socket.emit('error', 'Failed to send message');
      }
    });

    // Handle reaction
    socket.on('add_reaction', async ({ messageId, emoji }) => {
      try {
        const { rows } = await pool.query(
          'SELECT reactions FROM messages WHERE id = $1',
          [messageId]
        );
        if (rows.length === 0) return socket.emit('error', 'Message not found');

        const reactions = rows[0].reactions || {};
        if (!reactions[emoji]) reactions[emoji] = [];
        if (!reactions[emoji].includes(userId)) {
          reactions[emoji].push(userId);
        } else {
          reactions[emoji] = reactions[emoji].filter(id => id !== userId);
        }

        await pool.query('UPDATE messages SET reactions = $1 WHERE id = $2', [reactions, messageId]);
        io.to('general').emit('message_reaction', { messageId, reactions });
      } catch (err) {
        socket.emit('error', 'Failed to add reaction');
      }
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      onlineUsers.delete(userId);
      socket.broadcast.emit('user_offline', { userId });
    });
  });
};

module.exports = { handleSocketEvents, onlineUsers };
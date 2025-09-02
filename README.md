# Real-time Chat Application

A full-featured real-time chat application built with Node.js, Express, Socket.IO, and PostgreSQL.

## Features

- Real-time messaging via WebSocket
- User authentication (JWT)
- Message history
- Typing indicators
- Online presence
- File sharing (images, PDFs, text)
- Emoji reactions

## Quick Start

### Using Docker Compose (Recommended)

```bash
cp .env.example .env
docker-compose up --build
```

### Manual Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up PostgreSQL and create database `chatdb`.

3. Copy `.env.example` to `.env` and configure.

4. Run migrations:
   ```bash
   psql -U postgres -d chatdb -f schema.sql
   ```

5. Start the server:
   ```bash
   npm start
   ```

6. Open http://localhost:4000 in your browser.

## API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/chat/messages` - Get message history
- `POST /api/file/upload` - Upload file

## WebSocket Events

- `send_message` - Send a new message
- `typing` - Typing indicator
- `add_reaction` - Add emoji reaction
- `new_message` - New message received
- `user_typing` - User typing indicator
- `user_online` - User came online
- `user_offline` - User went offline
- `message_reaction` - Message reaction update

## Testing

```bash
npm test
```

## License

MIT
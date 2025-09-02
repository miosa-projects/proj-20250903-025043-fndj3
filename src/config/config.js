module.exports = {
  jwtSecret: process.env.JWT_SECRET || 'supersecret',
  jwtExpiresIn: '7d',
  bcryptSaltRounds: 12,
  fileUploadPath: './uploads',
  maxFileSize: 5 * 1024 * 1024, // 5MB
  allowedFileTypes: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/plain'],
};
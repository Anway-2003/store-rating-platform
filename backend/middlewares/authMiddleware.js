const jwt = require('jsonwebtoken');

const verifyRole = (allowedRoles) => {
  return (req, res, next) => {
    try {
      // 1. Look for the Authorization header (Format: "Bearer <token>")
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Access Denied. No token provided.' });
      }

      // 2. Extract the token
      const token = authHeader.split(' ')[1];

      // 3. Verify the token using your secret key from .env
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Attach the decoded payload (id, role) to the request so the controller can use it
      req.user = decoded; 

      // 4. Check if the user's role is in the allowed roles array
      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({ message: 'Access Denied. Insufficient permissions.' });
      }

      // 5. If everything passes, move on to the actual route controller
      next();
    } catch (error) {
      res.status(400).json({ message: 'Invalid or expired token.' });
    }
  };
};

module.exports = { verifyRole };
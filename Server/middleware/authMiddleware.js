import User from "../models/User.js";

// Middleware to check user is authenticated

export const protect = async (req, res, next) => {
  try {
    // Try to get userId from Clerk middleware first
    let userId = req.auth?.userId;

    // If Clerk middleware didn't set req.auth, try to extract from Authorization header
    if (!userId && req.headers.authorization) {
      const authHeader = req.headers.authorization;
      if (authHeader.startsWith('Bearer ')) {
        const token = authHeader.substring(7);
        
        // The Clerk token is a JWT, try to decode it to get the userId from the 'sub' claim
        try {
          const parts = token.split('.');
          if (parts.length === 3) {
            const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());
            userId = payload.sub;
            console.log("Decoded userId from token:", userId);
          } else {
            // If not a valid JWT, use the token as-is (fallback)
            userId = token;
            console.log("Using token as userId:", userId);
          }
        } catch (decodeError) {
          console.error("Error decoding token:", decodeError);
          // Fallback: use token as userId
          userId = token;
        }
      }
    }

    if (!userId) {
      console.log("No userId found in request, headers:", req.headers);
      return res.status(401).json({ message: "Not authorized, no user found" });
    }

    let user = await User.findById(userId);
    
    // If user doesn't exist in database, create them with default data
    if (!user) {
      try {
        const userData = {
          _id: userId,
          email: "user@example.com",
          username: "User",
          image: "",
          recentSearchedCities: [],
        };
        
        user = await User.create(userData);
        console.log("Created new user in database:", userId);
      } catch (createError) {
        console.error("Error creating user:", createError);
        return res.status(500).json({ message: "Could not create user in database" });
      }
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Auth middleware error:", error);
    return res.status(500).json({ message: error.message });
  }
};

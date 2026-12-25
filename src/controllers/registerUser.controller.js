import User from "../models/User.model.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";

async function registerUser(req, res) {
  try {
    const { name, email, phone, password } = req.body;

    // make all fields required
    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    // User already exists
    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { phone }],
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email or phone number already registered.",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // take email and convert it to lowercase and trim it to remove any whitespace and then split it at the @ symbol and take the first part of the email and append @fluxpay to it to create a unique upiID for the user
    const sanitizedName = email.toLowerCase().trim();
    const upiId = `${sanitizedName.split("@")[0]}@fluxpay`;

    // Create user
    const newUser = new User({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      phone,
      upiId,
    });

    // Save user in MongoDB
    await newUser.save();

    // commenting since made separate function for generating token in utils/generateToken.js
    // Generate JWT Token
    // const generatedToken = jwt.sign(
    //   { id: newUser._id }, // put MongoDB _id to normal id varibale
    //   process.env.JWT_SECRET,
    //   { expiresIn: "30d" },
    // );
    const generatedToken = generateToken(newUser._id);

    // Send response
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      token: generatedToken,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        balance: newUser.balance,
        hasMpinSet: false,
        upiId: newUser.upiId,
      },
    });
  } catch (error) {
    console.error("Error registering user:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message, // do not send the entire error object to the client for security reasons in production
    });
  }
}

export default registerUser;

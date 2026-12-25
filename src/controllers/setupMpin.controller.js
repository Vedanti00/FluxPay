import User from "../models/User.model.js";
import bcrypt from "bcryptjs";

const setupMpin = async (req, res) => {
  try {
    const { mpin } = req.body;

    // Validate mpin
    if (
      !mpin ||
      mpin.length !== 4 ||
      mpin.split("").some((char) => char < "0" || char > "9")
    ) {
      return res.status(400).json({
        success: false,
        message: "MPIN must be a 4-digit number",
      });
    }

    // Hash the mpin
    const salt = await bcrypt.genSalt(10);
    const hashedMpin = await bcrypt.hash(mpin.toString(), salt);

    const user = await User.findById(req.user._id);
    user.mpin = hashedMpin;
    await user.save();

    res.json({
      success: true,
      message: "MPIN set successfully",
    });
  } catch (error) {
    console.error("Setup MPIN Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message, // do not send the entire error object to the client for security reasons in production
    });
  }
};

export default setupMpin;
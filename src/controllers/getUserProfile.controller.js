import User from "../models/User.model.js";

const getUserProfile = async (req, res) => {
  console.log("NEW PROTECT RUNNING");
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (user) {
      // convert the mongoose document to a plain JavaScript object and add hasMpinSet property
      const responseUser = user.toObject();
      responseUser.hasMpinSet = !!user.mpin;
      res.json(responseUser);
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export default getUserProfile;

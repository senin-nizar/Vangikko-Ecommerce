import User from "../model/User.js";

const SAFE = "name email phone addresses";

const makeDefault = (user, id) => {
  user.addresses.forEach((a) => (a.isDefault = a._id.equals(id)));
};
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select(SAFE);
    if (!user) return res.status(404).json({ message: "User not found." });
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not fetch user profile." });
  }
};
export const updateProfile = async (req, res) => {
  try {
    const name = req.body?.name?.trim();
    const phone = req.body?.phone?.trim() || "";
    if (!name) return res.status(400).json({ message: "Name is required" });
    if (phone && !/^\d{10}$/.test(phone)) {
      return res.status(400).json({ message: "Phone must be 10 digits" });
    }
    await User.findByIdAndUpdate(req.user.id, { name, phone });
    res.json({ message: "Profile updated ✅" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Could not update profile ❌" });
  }
};

export const addAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found." });
    const address = user.addresses.create({ ...req.body, isDefault: false });
    if (isDuplicate(user, address)) {
      return res.status(409).json({ message: "This address is already saved" });
    }
    user.addresses.push(address);
    if (user.addresses.length === 1 || req.body?.isDefault)
      makeDefault(user, address._id);
    await user.save();
    res.json({ message: "Address added successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not add address." });
  }
};
export const updateAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const address = user.addresses.id(req.params.id);
    if (!address) return res.status(404).json({ message: "Address not found" });

    // isDefault is handled separately, so there is never more or less than one
    const { _id, isDefault, ...changes } = req.body || {};
    address.set(changes);
    if (isDefault === true) makeDefault(user, address._id);
    await user.save();

    res.json(user.addresses);
  } catch (error) {
    console.error(error.message);
    res.status(400).json({ message: "Could not update address" });
  }
};

export const deleteAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    user.addresses.pull(req.params.id);
    // if addresses remain but none is default, pick the first
    if (user.addresses.length && !user.addresses.some((a) => a.isDefault)) {
      user.addresses[0].isDefault = true;
    }
    await user.save();
    res.json(user.addresses);
  } catch (error) {
    console.error(error.message);
    res.status(400).json({ message: "Could not delete address" });
  }
};
const addressKey = (a) =>
  ["fullName", "phone", "street", "city", "state", "pincode"]
    .map((field) =>
      String(a[field] || "")
        .toLowerCase()
        .replace(/[\s.,-]/g, ""),
    )
    .join("|");

// is there another saved address with the same details?
const isDuplicate = (user, address) =>
  user.addresses.some(
    (a) => !a._id.equals(address._id) && addressKey(a) === addressKey(address),
  );

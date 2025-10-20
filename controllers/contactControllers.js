const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");

// @desc    Get all contacts
// @route   GET /api/v1/contact
// @access  Public
exports.getAllContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find({ user_id: req.user.id });
  res.status(200).json(contacts);
});

// @desc    Get single contact
// @route   GET /api/v1/contact/:id
// @access  Public
exports.getContact = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const contact = await Contact.findOne({id, user_id: req.user.id});
  if (!contact) {
    res.status(404);
    throw new Error(`Contact not found`);
  }
  res.status(200).json(contact);
});

// @desc    Create new contact
// @route   POST /api/v1/contact
// @access  Public
exports.createContact = asyncHandler(async (req, res) => {
  const { name, email, mobile } = req.body;
  if (!name || !email || !mobile) {
    res.statusCode = 400;
    throw new Error(
      "please provide all the required fields: name, email, and mobile"
    );
  }

  // Check if contact already exists
  const existingContact = await Contact.findOne({
    email,
    user_id: req.user.id,
  });

  if (existingContact) {
    res.statusCode = 409;
    throw new Error("Contact is already exists");
  }
  const contact = await Contact.create({
    name,
    email,
    mobile,
    user_id: req.user.id,
  });
  if (!contact) {
    res.statusCode = 401;
    throw new Error("Contact not created, please try again");
  }
  res
    .status(200)
    .json({ status: true, message: "Contact created successfully" });
});

// @desc    Update contact
// @route   PUT /api/v1/contact/:id
// @access  Private
exports.updateContact = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const contact = await Contact.findOne({id});
  if (!contact) {
    res.status(404);
    throw new Error(`Contact not found`);
  }
  const { name, email, mobile } = req.body;

  if (!name || !email || !mobile) {
    res.status(400);
    throw new Error(
      "Please provide all the required fields: name, email, and mobile"
    );
  }
  

  if (contact.user_id.toString() !== req.user.id) {
    res.status(401);
    throw new Error("User is not authorized");
  }

  const updatedContact = await Contact.findByIdAndUpdate(
    id,
    { name, email, mobile },
    { new: true, runValidators: true }
  );
  if (!updatedContact) {
    res.status(401);
    throw new Error("Contact not updated, please try again");
  }
  res
    .status(200)
    .json({ status: true, message: "Contact updated successfully" });
});

// @desc    Delete contact
// @route   DELETE /api/v1/contact/:id
// @access  Private
exports.deleteContact = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const contact = await Contact.findById(id);
  if (!contact) {
    res.statusCode = 404;
    throw new Error(`Contact not found`);
  }

  if (contact.user_id.toString() !== req.user.id) {
    res.status(401);
    throw new Error("User is not authorized");
  }

  const deletedContact = await Contact.findByIdAndDelete(id);
  if (!deletedContact) {
    res.statusCode = 401;
    throw new Error("Contact not deleted, please try again");
  }
  res
    .status(200)
    .json({ status: true, message: "Contact deleted successfully" });
});

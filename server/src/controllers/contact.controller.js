const contactsService = require("../services/contact.service");
const { asyncHandler, parsePositiveInt } = require("../lib/errors");

const createContact = asyncHandler(async (req, res) => {
  const contact = await contactsService.createContact(req.user.userId, req.body);

  return res.status(201).json({
    success: true,
    message: "Emergency contact added successfully",
    contact,
  });
});

const getContacts = asyncHandler(async (req, res) => {
  const contacts = await contactsService.getContacts(req.user.userId);

  return res.status(200).json({
    success: true,
    contacts,
  });
});

const updateContact = asyncHandler(async (req, res) => {
  const contactId = parsePositiveInt(req.params.id, "contact ID");
  const contact = await contactsService.updateContact(
    req.user.userId,
    contactId,
    req.body
  );

  return res.status(200).json({
    success: true,
    message: "Emergency contact updated successfully",
    contact,
  });
});

const deleteContact = asyncHandler(async (req, res) => {
  const contactId = parsePositiveInt(req.params.id, "contact ID");
  await contactsService.deleteContact(req.user.userId, contactId);

  return res.status(200).json({
    success: true,
    message: "Emergency contact deleted successfully",
  });
});

module.exports = {
  createContact,
  getContacts,
  updateContact,
  deleteContact,
};

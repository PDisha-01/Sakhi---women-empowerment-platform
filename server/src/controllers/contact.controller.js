const contactsService = require("../services/contact.service");


async function createContact(req, res) {
  try {
    const userId = req.user.userId;

    const contact = await contactsService.createContact(
      userId,
      req.body
    );

    return res.status(201).json({
      success: true,
      message: "Emergency contact added successfully",
      contact,
    });

  } catch (error) {
    console.error("Create contact error:", error);

    if (error.message === "Name and phone are required") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to add emergency contact",
    });
  }
}


async function getContacts(req, res) {
  try {
    const userId = req.user.userId;

    const contacts =
      await contactsService.getContacts(userId);

    return res.status(200).json({
      success: true,
      contacts,
    });

  } catch (error) {
    console.error("Get contacts error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch emergency contacts",
    });
  }
}


async function updateContact(req, res) {
  try {
    const userId = req.user.userId;
    const contactId = req.params.id;

    const contact =
      await contactsService.updateContact(
        userId,
        contactId,
        req.body
      );

    return res.status(200).json({
      success: true,
      message: "Emergency contact updated successfully",
      contact,
    });

  } catch (error) {
    console.error("Update contact error:", error);

    if (error.message === "Name and phone are required") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    if (error.message === "Contact not found") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to update emergency contact",
    });
  }
}


async function deleteContact(req, res) {
  try {
    const userId = req.user.userId;
    const contactId = req.params.id;

    await contactsService.deleteContact(
      userId,
      contactId
    );

    return res.status(200).json({
      success: true,
      message: "Emergency contact deleted successfully",
    });

  } catch (error) {
    console.error("Delete contact error:", error);

    if (error.message === "Contact not found") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to delete emergency contact",
    });
  }
}


module.exports = {
  createContact,
  getContacts,
  updateContact,
  deleteContact,
};
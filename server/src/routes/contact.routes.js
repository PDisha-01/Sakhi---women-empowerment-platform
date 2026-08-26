const express = require("express");

const contactController = require("../controllers/contact.controller");
const { authenticate } = require("../middleware/auth.middleware");

const router = express.Router();


router.post(
  "/",
  authenticate,
  contactController.createContact
);


router.get(
  "/",
  authenticate,
  contactController.getContacts
);


router.put(
  "/:id",
  authenticate,
  contactController.updateContact
);


router.delete(
  "/:id",
  authenticate,
  contactController.deleteContact
);


module.exports = router;
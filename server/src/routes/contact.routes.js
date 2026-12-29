const express = require("express");
const contactController = require("../controllers/contact.controller");
const { authenticate } = require("../middleware/auth.middleware");
const { validate } = require("../middleware/validate.middleware");
const { contactSchema } = require("../validators/schemas");

const router = express.Router();

router.use(authenticate);

router.post("/", validate(contactSchema), contactController.createContact);
router.get("/", contactController.getContacts);
router.put("/:id", validate(contactSchema), contactController.updateContact);
router.delete("/:id", contactController.deleteContact);

module.exports = router;

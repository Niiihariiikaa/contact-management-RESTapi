const express = require('express');
const router =express.Router();
const {
    getContact, 
    createContact,
    getContactById,
    updateContact,
    deleteContact
} = require('../controllers/contactController');


const validateToken  = require('../middleware/ValidateTokenHandler');
router.use(validateToken); // to protect all routes below this line


/*router.route("/").get((req,res)=>{
    res.status(200).json({message: "Get all contacts"});
});*/

router.route("/").get(getContact).post(createContact); // since same route we can adjust here

//router.route("/").post(createContact);

router.route("/:id")
  .get(getContactById)
  .put(updateContact)   
  .delete(deleteContact);
/*
router.route("/:id").post(updateContact);

router.route("/:id").delete(deleteContact);
*/



module.exports=router;
const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");

const {
  createActivity,
  getActivities,
  sendJoinRequest,
  approveRequest,
  rejectRequest
  , getActivityById
} = require("../controllers/activity.controller");

/*
=========================
GET ALL ACTIVITIES
=========================
*/
router.get("/", getActivities);

router.get("/:id", auth, getActivityById);


/*
=========================
CREATE ACTIVITY (AUTH REQUIRED)
=========================
*/
router.post("/", auth, createActivity);

/*
=========================
SEND JOIN REQUEST
=========================
*/
router.post("/:id/request", auth, sendJoinRequest);

/*
=========================
HOST APPROVE REQUEST
=========================
*/
router.post("/:activityId/approve/:userId", auth, approveRequest);

/*
=========================
HOST REJECT REQUEST
=========================
*/
router.post("/:activityId/reject/:userId", auth, rejectRequest);

module.exports = router;

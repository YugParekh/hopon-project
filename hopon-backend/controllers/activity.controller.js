const Activity = require("../models/Activity");


/*
====================================
CREATE ACTIVITY
====================================
*/
exports.createActivity = async (req,res) => {

  try {

    const activity = new Activity({
      ...req.body,
      host: req.user.id
    });

    await activity.save();

    res.status(201).json(activity);

  } catch(err) {

    console.log(err);

    res.status(500).json({
      message:"Server error creating activity"
    });

  }

};



/*
====================================
GET ALL ACTIVITIES
====================================
*/
exports.getActivities = async (req,res) => {

  try {

    const userId = req.user?.id; // optional if auth used

    const activities = await Activity
      .find()
      .populate("host","name");

    const formatted = activities.map(activity => {

      let myRequest = null;

      if(userId){

        const found = activity.joinRequests.find(
          r => r.user.toString() === userId
        );

        if(found){
          myRequest = found.status;
        }

      }

      return {
        ...activity.toObject(),
        myRequestStatus: myRequest || "none"
      };

    });

    res.json(formatted);

  } catch(err) {

    console.log(err);

    res.status(500).json({
      message:"Server error fetching activities"
    });

  }

};





exports.getActivityById = async (req,res) => {

  try {

    const activity = await Activity
      .findById(req.params.id)
      .populate("host","name");

    if(!activity){
      return res.status(404).json({message:"Not found"});
    }

    const request = activity.joinRequests.find(
      r => r.user.toString() === req.user.id
    );

    res.json({
      ...activity.toObject(),
      myRequestStatus: request ? request.status : "none"
    });

  } catch(err) {

    res.status(500).json({message:"Server error"});
  }

};



/*
====================================
SEND JOIN REQUEST
====================================
*/
exports.sendJoinRequest = async (req,res) => {

  try {

    const activity = await Activity.findById(req.params.id);

    if(!activity){
      return res.status(404).json({
        message:"Activity not found"
      });
    }

    // prevent host joining own event
    if(activity.host.toString() === req.user.id){
      return res.status(400).json({
        message:"Host cannot join own activity"
      });
    }

    const alreadyRequested = activity.joinRequests.find(
      r => r.user.toString() === req.user.id
    );

    if(alreadyRequested){
      return res.status(400).json({
        message:"Already requested"
      });
    }

    activity.joinRequests.push({
      user:req.user.id,
      status:"pending"
    });

    await activity.save();

    res.json({
      status:"pending"
    });

  } catch(err) {

    console.log(err);

    res.status(500).json({
      message:"Server error"
    });

  }

};

/*
====================================
APPROVE REQUEST (HOST ONLY)
====================================
*/
exports.approveRequest = async (req,res) => {

  try {

    const { activityId, userId } = req.params;

    const activity = await Activity.findById(activityId);

    if(!activity){
      return res.status(404).json({message:"Activity not found"});
    }

    // only host allowed
    if(activity.host.toString() !== req.user.id){
      return res.status(403).json({message:"Not authorized"});
    }

    const request = activity.joinRequests.find(
      r => r.user.toString() === userId
    );

    if(!request){
      return res.status(404).json({message:"Request not found"});
    }

    request.status = "accepted";

    activity.participants.push(userId);

    await activity.save();

    res.json({message:"User approved"});

  } catch(err){
    console.log(err);
    res.status(500).json({message:"Server error"});
  }
};



/*
====================================
REJECT REQUEST
====================================
*/
exports.rejectRequest = async (req,res) => {

  try {

    const { activityId, userId } = req.params;

    const activity = await Activity.findById(activityId);

    if(activity.host.toString() !== req.user.id){
      return res.status(403).json({message:"Not authorized"});
    }

    const request = activity.joinRequests.find(
      r => r.user.toString() === userId
    );

    request.status = "rejected";

    await activity.save();

    res.json({message:"Request rejected"});

  } catch(err){
    res.status(500).json({message:"Server error"});
  }

};


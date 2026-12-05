import Profile from "../models/profile.js";

export const add_profile = async(req, res) => {
    try {
        const {date_of_birth, github_profile, languages, skills} = req.body;
        const user_id = req.user.id;
        if(!user_id){
            return res.status(400).json({success: false, message: "Please login"});
        };
        if(!date_of_birth || !github_profile || !languages || !skills){
            return res.status(400).json({success: false, message: 'Provide Info'});
        };
        const any_profile = await Profile.count();
        if(any_profile > 0){
            return res.status(400).json({success: false, message: 'Profile Exists'});
        };
        const new_profile = await Profile.create({
            user_id,
            date_of_birth,
            github_profile,
            languages,
            skills
        });
        if(!new_profile){
            return res.status(500).json({success: false, message: 'Failed to add profile'});
        };
        return res.status(200).json({success: true, message: 'Profile added'})
    } catch (error) {
        console.error(`Error with adding a profile ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_profile = async(req, res) => {
    try {
        const profile = await Profile.findAll();
        if(!profile){
            return res.status(404).json({success: false, message: 'Failed to get Profile'});
        };
        return res.status(200).json({success: true, message: 'Profile Fetched', data: profile});
    } catch (error) {
        console.error(`Error with getting profile ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const update_profile = async(req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Provide Record id'});
        };
        const {date_of_birth, github_profile, languages, skills} = req.body;
        const profile = await Profile.findByPk(id);
        if(!profile){
            return res.status(404).json({success: false, message: 'Invalid ID'});
        };
        const updated_profile = await profile.update({date_of_birth, github_profile, languages, skills});
        if(!updated_profile){
            return res.status(500).json({success: false, message: 'Failed to update Profile Record'});
        };
        return res.status(200).json({success: true, message: 'Profile Updated'});
    } catch (error) {
        console.error(`Error with updating profile ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const toggle_profile_status = async(req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Provide Record id'});
        };
        const {status} = req.body;
        const profile = await Profile.findByPk(id);
        if(!profile){
            return res.status(404).json({success: false, message: 'Invalid ID'});
        };
        const updated_profile = await profile.update({status: status});
        if(!updated_profile){
            return res.status(500).json({success: false, message: 'Failed to update Profile Record'});
        };
        return res.status(200).json({success: true, message: 'Profile Updated'})
    } catch (error) {
        console.error(`Error with toggling profile status ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const delete_profile = async(req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Provide record id'});
        };
        const profile = await Profile.findByPk(id);
        if(!profile){
            return res.status(404).json({success: false, message: 'Profile Invalid'});
        };
        await profile.destroy();
        return res.status(200).json({success: true, message: 'Profile deleted'})
    } catch (error) {
        console.error(`Error with deleting profile ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};
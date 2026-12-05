import Project from "../models/projects.js";

export const add_project = async(req, res) => {
    try {
        const {name, project_url, description, collaboration, is_public} = req.body;
        if(!name || !project_url || !description || typeof is_public !== 'boolean'){
            return res.status(400).json({success: false, message: 'Missing Info'});
        };
        const new_project = await Project.create({
            name,
            project_url,
            description,
            collaborators: collaboration || null,
            is_public
        });
        if(!new_project){
            return res.status(500).json({success: false, message: 'Failed to add new project'});
        };
        return res.status(201).json({success: true, message: 'Project Added'});
    } catch (error) {
        console.error(`Error with adding a new project ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_projects = async(req, res) => {
    try {
        const projects = await Project.findAll();
        if(!projects || projects.length === 0){
            return res.status(404).json({success: false, message: 'No Projects Fetched'});
        };
        return res.status(200).json({success: true, message: 'Project Fetched', data: projects});
    } catch (error) {
        console.error(`Error with getting all projects ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const update_project = async(req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Provide Id'});
        };
        const {name, project_url, description, collaboration, is_public} = req.body;
        const project = await Project.findByPk(id);
        if(!project){
            return res.status(404).json({success: false, message: 'Invalid ID'});
        };
        const updated_project = await project.update({
            name,
            project_url,
            description,
            collaborators: collaboration,
            is_public
        });
        if(!updated_project){
            return res.status(500).json({success: false, message: 'Failed to update project'});
        };
        return res.status(200).json({success: true, message: 'Project Updated'});
    } catch (error) {
        console.error(`Error with updating project info ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const delete_project = async(req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Provide Id'});
        };
        const project = await Project.findByPk(id);
        if(!project){
            return res.status(404).json({success: false, message: 'Invalid ID'});
        };
        await project.destroy();
        return res.status(200).json({success: true, message: 'Project Deleted'})
    } catch (error) {
        console.error(`Error with deleting project ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};
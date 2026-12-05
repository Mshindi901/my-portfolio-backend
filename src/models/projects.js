import { sequelize } from "../config/database.js";
import { DataTypes } from "sequelize";

const Project = sequelize.define('projects', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    project_url: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    collaborators: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        allowNull: true
    },
    is_public: {
        type: DataTypes.BOOLEAN,
        allowNull: false
    }
}, {timestamps: true});

export default Project;
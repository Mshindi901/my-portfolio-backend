import { sequelize } from "../config/database.js";
import { DataTypes } from "sequelize";

const Profile = sequelize.define('profiles', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false
    },
    user_id: {
        type: DataTypes.UUID,
        references: {
            model: 'users',
            key: 'id'
        },
        allowNull: false
    },
    date_of_birth: {
        type: DataTypes.DATE,
        allowNull: false
    },
    github_profile: {
        type: DataTypes.STRING,
        allowNull: false
    },
    languages: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false
    },
    skills: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('active', 'inactive'),
        defaultValue: 'active',
        allowNull: false
    }
}, {timestamps: true});

export default Profile;
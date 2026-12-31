import roleDefinition from "./role.js";
import profileDefinition from "./profile.js";
import defaultIdentity from "../../dbModelling/src/defaultIdentity.js";

const groupDefinition = {
    "name": "Group",
    "plural": "Groups",
    "description": "Group of profiles assigned to specific roles",
    "version": "1.0.0",
    "author": "Roberto Stefani",
    "license": "MIT",
    "keywords": [
        "profilation",
        "application",
        "group",
        "profiles",
        "roles"
    ],
    "properties":[
        defaultIdentity,
        {
            "name": {"application":"code", "mysql":"code", "mongodb":"code"},
            "description": "Group unique code",
            "possibleTypes": [
                {
                    "application":{"type":"text", "maxLength":100, "required":true},
                    "mysql":{"type":"varchar", "maxLength":100, "required":true},
                    "mongodb":{"type":"string", "maxLength":100, "required":true}
                }
            ]
        },
        {
            "name": {"application":"name", "mysql":"name", "mongodb":"name"},
            "description": "Group display name",
            "possibleTypes": [
                {
                    "application":{"type":"text", "maxLength":100, "required":true},
                    "mysql":{"type":"varchar", "maxLength":100, "required":true},
                    "mongodb":{"type":"string", "maxLength":100, "required":true}
                }
            ]
        },
        {
            "name": {"application":"description", "mysql":"description", "mongodb":"description"},
            "description": "Group description",
            "possibleTypes": [
                {
                    "application":{"type":"text", "maxLength":255, "required":false},
                    "mysql":{"type":"varchar", "maxLength":255, "required":false},
                    "mongodb":{"type":"string", "maxLength":255, "required":false}
                }
            ]
        },
        {
            "name": {"application":"isActive", "mysql":"is_active", "mongodb":"isActive"},
            "description": "Indicates if the group is active",
            "possibleTypes": [
                {
                    "application":{"type":"boolean", "required":true, "defaultValue":true},
                    "mysql":{"type":"boolean", "required":true, "defaultValue":true},
                    "mongodb":{"type":"boolean", "required":true, "defaultValue":true}
                }
            ]
        },
        // eslint-disable-next-line no-undef
        createdAt,
        // eslint-disable-next-line no-undef
        updatedAt,
    ],
    "linkedProperties":[
        {
            "name": {"application":"profiles", "mysql":"profiles", "mongodb":"profiles"},
            "multiplicity":true,
            "description": "Profiles in this group",
            "type": profileDefinition, 
        },
        {
            "name": {"application":"roles", "mysql":"roles", "mongodb":"roles"},
            "multiplicity":true,
            "description": "Roles assigned to this group",
            "type": roleDefinition, 
        }
    ]
};

export default groupDefinition;

// eslint-disable-next-line no-unused-vars
import roleDefinition from "./role.js";
import profileDefinition from "./profile.js";
import defaultIdentity from "../../dbModelling/src/defaultIdentity.js";

export const userStatusOptions = ["active", "inactive", "disabled", "deleted", "blacklisted"];
const userDefinition = {
        "name": "User",
        "plural": "Users",
        "description": "Application user",
        "version": "1.0.0",
        "author": "Roberto Stefani",
        "license": "MIT",
        "keywords": [
            "profilation",
            "application",
            "user session",
            "logging in"
        ],
        "properties":[
            defaultIdentity,
            {
                "name": {"application":"userName", "mysql":"user_name", "mongodb":"userName"},
                "description": "User name for login",
                "possibleTypes": [
                    {
                        "application":{"type":"text", "maxLength":200, "required":true},
                        "mysql":{"type":"varchar", "maxLength":200, "required":true},
                        "mongodb":{"type":"string", "maxLength":200, "required":true}
                    }
                ]
            },
            {
                "name": {"application":"password", "mysql":"password", "mongodb":"password"},
                "description": "User password (bcrypt)",
                "possibleTypes": [
                    {
                        "application":{"type":"text", "maxLength":60, "required":true},
                        "mysql":{"type":"varchar", "maxLength":60, "required":true},
                        "mongodb":{"type":"string", "maxLength":60, "required":true}
                    }
                ]
            },
            {
                "name": {"application":"fullName", "mysql":"full_name", "mongodb":"fullName"},
                "description": "User full name",
                "possibleTypes": [
                    {
                        "application":{"type":"text", "maxLength":255, "required":true},
                        "mysql":{"type":"varchar", "maxLength":255, "required":true},
                        "mongodb":{"type":"string", "maxLength":255, "required":true}
                    }
                ]
            },
            {
                "name": {"application":"identifierData", "mysql":"identifier_data", "mongodb":"identifierData"},
                "description": "Additional identifier data",
                "possibleTypes": [
                    {
                        "application":{"type":"text", "maxLength":255, "required":false},
                        "mysql":{"type":"varchar", "maxLength":255, "required":false},
                        "mongodb":{"type":"string", "maxLength":255, "required":false}
                    }
                ]
            },
            {
                "name": {"application":"email", "mysql":"email", "mongodb":"email"},
                "description": "User email address",
                "possibleTypes": [
                    {
                        "application":{"type":"text", "maxLength":255, "required":true},
                        "mysql":{"type":"varchar", "maxLength":255, "required":true},
                        "mongodb":{"type":"string", "maxLength":255, "required":true}
                    }
                ]
            },
            {
                "name": {"application":"status", "mysql":"status", "mongodb":"status"},
                "description": "Indicates the user status",
                "possibleTypes": [
                    {
                        "application":{"type":"text", "required":true, "options":userStatusOptions},
                        "mysql":{"type":"enum", "options":userStatusOptions, "required":true, "maxLength":200},
                        "mongodb":{"type":"string", "options":userStatusOptions, "required":true, "maxLength":200}
                    }
                ]
            },
            {
                "name": {"application":"createdAt", "mysql":"created_at", "mongodb":"createdAt"},
                "description": "Creation timestamp UTC",
                "possibleTypes": [
                    {
                        "application":{"type":"datetime", "required":true},
                        "mysql":{"type":"datetime", "required":true},
                        "mongodb":{"type":"date", "required":true}
                    }
                ]
            },
            {
                "name": {"application":"updatedAt", "mysql":"updated_at", "mongodb":"updatedAt"},
                "description": "Last update timestamp UTC",
                "possibleTypes": [
                    {
                        "application":{"type":"datetime", "required":true},
                        "mysql":{"type":"datetime", "required":true},
                        "mongodb":{"type":"date", "required":true}
                    }
                ]
            }
        ],
        "linkedProperties":[
            {
                "name": {"application":"profiles", "mysql":"profiles", "mongodb":"profiles"},
                "multiplicity":true,
                "description": "User profiles",
                "type": profileDefinition, 
            },
        ]

        
    };
export default userDefinition;
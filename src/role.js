import defaultIdentity from "../../dbModelling/src/defaultIdentity";

const roleDefinition = {
    "name": "Role",
    "plural": "Roles",
    "description": "Application role",
    "version": "1.0.0",
    "author": "Roberto Stefani",
    "license": "MIT",
    "keywords": [
        "profilation",
        "application",
        "role",
        "permissions"
    ],
    "properties":[
        defaultIdentity,
        {
            "name": {"application":"code", "mysql":"code", "mongodb":"code"},
            "description": "Role unique code (e.g. ADMIN, USER)",
            "possibleTypes": [
                {
                    "application":{"type":"text", "maxLength":50, "required":true},
                    "mysql":{"type":"varchar", "maxLength":50, "required":true},
                    "mongodb":{"type":"string", "maxLength":50, "required":true}
                }
            ]
        },
        {
            "name": {"application":"name", "mysql":"name", "mongodb":"name"},
            "description": "Role display name",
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
            "description": "Role description",
            "possibleTypes": [
                {
                    "application":{"type":"text", "maxLength":255, "required":false},
                    "mysql":{"type":"varchar", "maxLength":255, "required":false},
                    "mongodb":{"type":"string", "maxLength":255, "required":false}
                }
            ]
        },
        {
            "name": {"application":"level", "mysql":"level", "mongodb":"level"},
            "description": "Role hierarchy level (lower is more privileged)",
            "possibleTypes": [
                {
                    "application":{"type":"number", "required":false, "defaultValue":100},
                    "mysql":{"type":"int", "required":false, "defaultValue":100},
                    "mongodb":{"type":"int", "required":false, "defaultValue":100}
                }
            ]
        },
        {
            "name": {"application":"isActive", "mysql":"is_active", "mongodb":"isActive"},
            "description": "Indicates if the role is active",
            "possibleTypes": [
                {
                    "application":{"type":"boolean", "required":true, "defaultValue":true},
                    "mysql":{"type":"boolean", "required":true, "defaultValue":true},
                    "mongodb":{"type":"boolean", "required":true, "defaultValue":true}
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
        },{
            "name": {"application":"permissions", "mysql":"permissions", "mongodb":"permissions"},
            "description": "Role permissions",
            "possibleTypes": [
                {
                    "application":{"type":"array", "subType":"text", "required":true},
                    "mysql":{"type":"varchar", "required":true},
                    "mongodb":{"type":"array", "required":true}
                }
            ]
        },
    ],
    "linkedProperties":[
        
    ]
};

export default roleDefinition;
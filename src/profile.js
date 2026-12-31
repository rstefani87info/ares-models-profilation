import userDefinition from "./user.js";
import groupDefinition from "./group.js";

const profileDefinition = {
    "name": "Profile",
    "plural": "Profiles",
    "description": "User profile details",
    "version": "1.0.0",
    "author": "Roberto Stefani",
    "license": "MIT",
    "keywords": [
        "profilation",
        "application",
        "profile",
        "user details"
    ],
    "properties":[
        // eslint-disable-next-line no-undef
        defaultIdentity,
        {
            "name": {"application":"nickname", "mysql":"nickname", "mongodb":"nickname"},
            "description": "User nickname",
            "possibleTypes": [
                {
                    "application":{"type":"text", "maxLength":100, "required":false},
                    "mysql":{"type":"varchar", "maxLength":100, "required":false},
                    "mongodb":{"type":"string", "maxLength":100, "required":false}
                }
            ]
        },
        {
            "name": {"application":"avatarUrl", "mysql":"avatar_url", "mongodb":"avatarUrl"},
            "description": "URL to user avatar image",
            "possibleTypes": [
                {
                    "application":{"type":"text", "maxLength":255, "required":false},
                    "mysql":{"type":"varchar", "maxLength":255, "required":false},
                    "mongodb":{"type":"string", "maxLength":255, "required":false}
                }
            ]
        },
        {
            "name": {"application":"bio", "mysql":"bio", "mongodb":"bio"},
            "description": "User biography",
            "possibleTypes": [
                {
                    "application":{"type":"text", "maxLength":1000, "required":false},
                    "mysql":{"type":"text", "required":false},
                    "mongodb":{"type":"string", "maxLength":1000, "required":false}
                }
            ]
        },
        {
            "name": {"application":"language", "mysql":"language", "mongodb":"language"},
            "description": "Preferred language code (e.g. it, en)",
            "possibleTypes": [
                {
                    "application":{"type":"text", "maxLength":10, "required":false},
                    "mysql":{"type":"varchar", "maxLength":10, "required":false},
                    "mongodb":{"type":"string", "maxLength":10, "required":false}
                }
            ]
        },
        {
            "name": {"application":"timezone", "mysql":"timezone", "mongodb":"timezone"},
            "description": "User timezone",
            "possibleTypes": [
                {
                    "application":{"type":"text", "maxLength":100, "required":false},
                    "mysql":{"type":"varchar", "maxLength":100, "required":false},
                    "mongodb":{"type":"string", "maxLength":100, "required":false}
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
            "name": {"application":"user", "mysql":"user_id", "mongodb":"userId"},
            "description": "User record identity",
            "type": userDefinition
        },
        {
            "name": {"application":"groups", "mysql":"groups", "mongodb":"groups"},
            "multiplicity":true,
            "description": "Profile groups",
            "type": groupDefinition, 
        },
    ]
};

export default profileDefinition;
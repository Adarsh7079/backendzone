import mongoose, { Schema, model, models} from "mongoose";
import bcrypt  from "bcryptjs";

export interface WorkExperience {
    company: string;
    role: string;
    period: string;
    isCurrent: boolean;
}

export interface CodingProfile {
    name: string;
    username: string;
    url: string;
}

export interface Project {
    title: string;
    url: string;
    description: string[]; // Array of strings for bullet points
}

export interface Skill {
    name: string;
    icon?: string;
    color?: string;
}

export interface User{
    email: string;
    name: string;
    phone: number;
    isVerify: boolean;
    password: string;
    role: string;
    work: WorkExperience[];
    codingProfiles: CodingProfile[];
    projects: Project[];
    skills?: Skill[];
    solvedProblemIds: mongoose.Types.ObjectId[];
    forgotPasswordToken?: string;
    forgotPasswordExpiry?: Date;
    verifyToken?: string;
    verifyTokenExpiry?: Date;
    createdAt?: Date;
    updatedAt?: Date;
}

const userSchema=new Schema <User>({
    name:{
        type:String, 
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String, 
        required:[true, "please provide a password"],
    },
    phone:{
        type:Number
    },
    isVerify:{
        type:Boolean, 
        default:false
    },
    role:{
        type:String, 
        default:"user"
    },
    work: [{
        company: String,
        role: String,
        period: String,
        isCurrent: { type: Boolean, default: false }
    }],
    codingProfiles: [{
        name: String,
        username: String,
        url: String
    }],
    projects: [{                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     
        title: String,
        url: String,
        description: [String]
    }],
    skills: [{
        name: String,
        icon: String,
        color: String
    }],
    solvedProblemIds: {
        type: [{
            type: Schema.Types.ObjectId,
            ref: "Problem"
        }],
        default: []
    },
    forgotPasswordToken:String,
    forgotPasswordExpiry:Date,
    verifyToken:String,
    verifyTokenExpiry:Date
},
{
    timestamps:true
});

userSchema.pre("save", async function () {
    if (this.isModified("password")) {
        this.password = await bcrypt.hash(this.password, 10);
    }
});

const User = models?.user || model<User>("user", userSchema);
export default User;

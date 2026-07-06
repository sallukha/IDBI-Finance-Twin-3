import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  fullName: string;
  age: number;
  salary: number;
  riskLevel: "Low" | "Medium" | "High";
  verified: boolean;
  otp?: string;
  otpExpiry?: number;
  isAdmin: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: { 
      type: String, 
      required: true, 
      unique: true, 
      lowercase: true,
      trim: true
    },
    passwordHash: { 
      type: String, 
      required: true 
    },
    fullName: { 
      type: String, 
      required: true,
      trim: true
    },
    age: { 
      type: Number, 
      required: true,
      min: 18
    },
    salary: { 
      type: Number, 
      required: true,
      min: 0
    },
    riskLevel: { 
      type: String, 
      enum: ["Low", "Medium", "High"],
      default: "Medium"
    },
    verified: {
      type: Boolean,
      default: false
    },
    otp: {
      type: String
    },
    otpExpiry: {
      type: Number
    },
    isAdmin: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

export const User = mongoose.model<IUser>('User', UserSchema);

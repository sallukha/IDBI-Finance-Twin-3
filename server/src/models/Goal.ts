import mongoose, { Schema, Document } from 'mongoose';

export interface IGoal extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  targetAmount: number;
  currentAmount: number;
  category: string;
  deadline: Date;
  createdAt: Date;
  updatedAt: Date;
}

const GoalSchema = new Schema<IGoal>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    targetAmount: {
      type: Number,
      required: true,
      min: 0
    },
    currentAmount: {
      type: Number,
      required: true,
      default: 0,
      min: 0
    },
    category: {
      type: String,
      required: true
    },
    deadline: {
      type: Date,
      required: true
    }
  },
  {
    timestamps: true
  }
);

export const Goal = mongoose.model<IGoal>('Goal', GoalSchema);

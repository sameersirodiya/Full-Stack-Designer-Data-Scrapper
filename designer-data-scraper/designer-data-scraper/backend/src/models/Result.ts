import { Schema, model, Document, Types } from 'mongoose';

export interface IResult extends Document {
  user: Types.ObjectId;
  data: any;
  createdAt: Date;
}
const ResultSchema = new Schema<IResult>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  data: { type: Schema.Types.Mixed, required: true },
  createdAt: { type: Date, default: Date.now }
});
export default model<IResult>('Result', ResultSchema);

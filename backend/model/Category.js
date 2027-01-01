import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Category name is required"],
        },
        isActive: {
            type: Boolean,
            default: true,
    },
},
{timestamps: true}
)

categorySchema.index({ name: 1 }, { unique: true,collation: { locale: 'en', strength: 2 } });
export default mongoose.model("Category", categorySchema);
import Category from "../model/Category.js";

const handleError = (res, error) => {
    if(error.code === 11000) {
        return res.status(400).json({ message: "Category name already exists" });//11000 is the error code for duplicate key error in MongoDB
    }
    if(error.name === 'ValidationError'|| error.name === 'CastError') {
        return res.status(400).json({ message: error.message });
    }
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
}

export const createCategory = async (req, res) => {
    try{
        const category = await Category.create(req.body);
        res.status(201).json({ message: "Category created successfully", category });
    }
    catch(error) {
        handleError(res, error);
    }
}

export const getCategories = async (req, res) => {
    try{
        const categories = await Category.find().sort({createdAt: -1});
        res.status(200).json({ categories });
    }
    catch(error) {
        handleError(res, error);
    }
};



export const updateCategory = async (req, res) => {
    try{
        const {name,isActive} = req.body;
        const update = {};
        if(name!==undefined) update.name = name;
        if(isActive!==undefined) update.isActive = isActive;
        const category = await Category.findByIdAndUpdate(req.params.id, update, {
            returnDocument: 'after',
            runValidators: true,
        });
        if(!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.status(200).json({ message: "Category updated successfully", category });
    }

    catch(error) {
        handleError(res, error);
    }

}
export const deleteCategory = async (req, res) => {
    try{
        const category = await Category.findByIdAndDelete(req.params.id);
        if(!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.status(200).json({ message: "Category deleted successfully" });
    }

    catch(error) {
        handleError(res, error);
    }
}
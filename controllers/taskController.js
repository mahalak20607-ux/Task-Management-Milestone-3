
const Task = require("../models/taskModel");

// CREATE TASK
const createTask = async (req, res, next) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// GET ALL TASKS WITH FILTER, SEARCH AND SORT
const getTasks = async (req, res, next) => {
    try {
        const { status, priority, search, sort } = req.query;

        let filter = {};

        if (status) {
            filter.status = status;
        }

        if (priority) {
            filter.priority = priority;
        }

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        let sortOption = {};

        if (sort === "newest") {
            sortOption.createdAt = -1;
        } else if (sort === "oldest") {
            sortOption.createdAt = 1;
        }

        const tasks = await Task.find(filter).sort(sortOption);

        res.status(200).json({
            success: true,
            message: "Tasks retrieved successfully",
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};

// GET TASK BY ID
const getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task retrieved successfully",
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// UPDATE TASK
const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// DELETE TASK
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

// GET TASK STATISTICS
const getTaskStats = async (req, res, next) => {
    try {
        const totalTasks = await Task.countDocuments();
        const pendingTasks = await Task.countDocuments({
            status: "Pending"
        });
        const inProgressTasks = await Task.countDocuments({
            status: "In Progress"
        });
        const completedTasks = await Task.countDocuments({
            status: "Completed"
        });

        res.status(200).json({
            success: true,
            message: "Task statistics retrieved successfully",
            data: {
                totalTasks,
                pendingTasks,
                inProgressTasks,
                completedTasks
            }
        });
    } catch (error) {
        next(error);
    }
};

// EXPORT ALL FUNCTIONS
module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
};

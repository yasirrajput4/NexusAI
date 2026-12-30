import Thread from "../models/Thread.js";

const getThreads = async (req, res, next) => {
  try {
    const threads = await Thread.find({ userId: req.user._id })
      .select("-messages") // Don't send messages in list — saves bandwidth
      .sort({ updatedAt: -1 });

    res.status(200).json({ threads });
  } catch (err) {
    next(err);
  }
};

const getThread = async (req, res, next) => {
  try {
    const thread = await Thread.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!thread) {
      return res.status(404).json({ error: "Thread not found" });
    }

    res.status(200).json({ thread });
  } catch (err) {
    next(err);
  }
};

const createThread = async (req, res, next) => {
  try {
    const { title } = req.body;

    const thread = await Thread.create({
      userId: req.user._id,
      title: title || "New Chat",
      messages: [],
    });

    res.status(201).json({ thread });
  } catch (err) {
    next(err);
  }
};

const updateThread = async (req, res, next) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }

    const thread = await Thread.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { title: title.trim() },
      { new: true, runValidators: true },
    );

    if (!thread) {
      return res.status(404).json({ error: "Thread not found" });
    }

    res.status(200).json({ thread });
  } catch (err) {
    next(err);
  }
};

const deleteThread = async (req, res, next) => {
  try {
    const thread = await Thread.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!thread) {
      return res.status(404).json({ error: "Thread not found" });
    }

    res.status(200).json({ message: "Thread deleted" });
  } catch (err) {
    next(err);
  }
};

const deleteAllThreads = async (req, res, next) => {
  try {
    await Thread.deleteMany({ userId: req.user._id });
    res.status(200).json({ message: "All threads deleted" });
  } catch (err) {
    next(err);
  }
};

export {
  getThreads,
  getThread,
  createThread,
  updateThread,
  deleteThread,
  deleteAllThreads,
};

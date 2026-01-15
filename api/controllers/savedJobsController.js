const SavedJob = require("../models/SavedJob");

// @desc Save a job
exports.saveJob = async (req, res) => {
    try {
        const exists = await SavedJob.findOne({ job: req.params.jobId, jobseeker: req.user._id });
        if (exists) return res.status(400).json({ message: "A vaga já foi salva" });

        const saved = await SavedJob.create({ job: req.params.jobId, jobseeker: req.user._id });
        res.status(201).json(saved);

    } catch (error) {
        res.status(500).json({ message: "Falha ao salvar a vaga", error: error.message });
    }
};

// @desc unsave a job
exports.unsaveJob = async (req, res) => {
    try {
        await SavedJob.findOneAndDelete({ job: req.params.jobId, jobseeker: req.user._id });
        res.json({ message: "Vaga removida da lista de salvas" });
    } catch (error) {
        res.status(500).json({ message: "Falha ao remover a vaga", error: error.message });
    }
};

// @desc Get saved jobs for current user
exports.getMySavedJobs = async (req, res) => {
    try {
        const savedJobs = await SavedJob.find({ jobseeker: req.user._id })
            .populate({
                path: "job",
                populate: {
                    path: "company",
                    select: "name companyName companyLogo",
                },
            });

        res.json(savedJobs);

    } catch (error) {
        res.status(500).json({ message: "Falha ao bucar ao vagas salvas", error: error.message });
    }
};
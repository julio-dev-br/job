const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
        applicant: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        resume: { type: String }, // can store uploaded version or link
        status: {
            type: String,
            enum: ["Aplicada", "Em revisão", "Rejeitada", "Aceita"],
            default: "Aplicada",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
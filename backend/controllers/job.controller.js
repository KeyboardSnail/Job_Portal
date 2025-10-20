import { Job } from "../models/job.model.js";
import { Company } from "../models/company.model.js";

// create a job (company user)
export const postJob = async (req, res) => {
    try {
        const { title, description, requirements, salary, experienceLevel, location, jobType, position, companyId } = req.body;
        if (!title || !description || !salary || !experienceLevel || !location || !jobType || !position || !companyId) {
            return res.status(400).json({ message: 'Missing required fields', success: false });
        }

        const company = await Company.findById(companyId);
        if (!company) return res.status(404).json({ message: 'Company not found', success: false });

        const job = await Job.create({
            title,
            description,
            requirements: requirements ? requirements.split(',') : [],
            salary,
            experienceLevel,
            location,
            jobType,
            position,
            company: companyId,
            created_by: req.id,
        });

        return res.status(201).json({ message: 'Job posted', job, success: true });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Server error', success: false });
    }
};

// get all jobs (public or authenticated)
export const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find().populate('company').sort({ createdAt: -1 });
        return res.status(200).json({ jobs, success: true });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Server error', success: false });
    }
};

// get admin (company owner) jobs
export const getAdminJobs = async (req, res) => {
    try {
        const userId = req.id;
        const jobs = await Job.find({ created_by: userId }).populate('company').sort({ createdAt: -1 });
        return res.status(200).json({ jobs, success: true });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Server error', success: false });
    }
};

export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId).populate('company');
        if (!job) return res.status(404).json({ message: 'Job not found', success: false });
        return res.status(200).json({ job, success: true });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Server error', success: false });
    }
};
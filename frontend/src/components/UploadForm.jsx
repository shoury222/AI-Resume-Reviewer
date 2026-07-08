import { useState } from "react";
import api from "../services/api";

function UploadForm() {
    const [file, setFile] = useState(null);
    const [jobDescription, setJobDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    async function handleSubmit(e) {
        e.preventDefault();

        if (!file) {
            alert("Please select a resume.");
            return;
        }

        setLoading(true);

        const formData = new FormData();

        formData.append("file", file);
        formData.append("job_description", jobDescription);

        try {
            const response = await api.post("/upload", formData);

            setResult(response.data);
        } catch (err) {

    console.error(err);

    if (err.response) {
        console.log("Status:", err.response.status);
        console.log("Data:", err.response.data);
    }

    alert("Something went wrong.");
}

        setLoading(false);
    }

    return (
        <>
            <form onSubmit={handleSubmit} className="space-y-4">

                <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => setFile(e.target.files[0])}
                    className="w-full border rounded p-3"
                />

                <textarea
                    rows="8"
                    placeholder="Paste Job Description"
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    className="w-full border rounded p-3"
                />

                <button
                    className="w-full bg-blue-600 text-white rounded-xl py-3"
                >
                    {loading ? "Analyzing..." : "Analyze Resume"}
                </button>

            </form>

            {result && (

                <div className="mt-8 space-y-6">

                    <div className="grid grid-cols-2 gap-6">

                        <div className="bg-green-100 rounded-xl p-5">

                            <h2 className="font-bold">
                                ATS Score
                            </h2>

                            <p className="text-4xl">
                                {result.ats_score}%
                            </p>

                        </div>

                        <div className="bg-blue-100 rounded-xl p-5">

                            <h2 className="font-bold">
                                Job Match
                            </h2>

                            <p className="text-4xl">
                                {result.job_match}%
                            </p>

                        </div>

                    </div>

                    <div>

                        <h2 className="font-bold text-xl mb-3">
                            Strengths
                        </h2>

                        <ul className="list-disc ml-5">

                            {result.strengths.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}

                        </ul>

                    </div>

                    <div>

                        <h2 className="font-bold text-xl mb-3">
                            Missing Skills
                        </h2>

                        <ul className="list-disc ml-5">

                            {result.missing_skills.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}

                        </ul>

                    </div>

                    <div>

                        <h2 className="font-bold text-xl mb-3">
                            Interview Questions
                        </h2>

                        <ol className="list-decimal ml-5">

                            {result.interview_questions.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}

                        </ol>

                    </div>

                </div>

            )}

        </>
    );
}

export default UploadForm;
import UploadForm from "./components/UploadForm";

function App() {

    return (

        <div className="min-h-screen bg-slate-100 flex justify-center items-center">

            <div className="bg-white p-10 rounded-2xl shadow-xl w-[850px]">

                <h1 className="text-4xl font-bold text-center text-blue-600">

                    ResumeIQ 🚀

                </h1>

                <p className="text-center mt-3 mb-8 text-gray-500">

                    AI Resume Reviewer powered by Gemini

                </p>

                <UploadForm />

            </div>

        </div>

    );

}

export default App;
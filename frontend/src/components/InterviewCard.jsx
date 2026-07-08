function InterviewCard({ questions }) {

    return (
        <div className="bg-white shadow rounded-xl p-5">

            <h2 className="text-xl font-bold mb-4">
                Interview Questions
            </h2>

            <ol className="list-decimal ml-5 space-y-3">

                {questions.map((question, index) => (

                    <li key={index}>
                        {question}
                    </li>

                ))}

            </ol>

        </div>
    );

}

export default InterviewCard;
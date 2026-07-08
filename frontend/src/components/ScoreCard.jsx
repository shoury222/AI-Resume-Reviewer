function ScoreCard({ title, score }) {
    return (
        <div className="bg-white shadow rounded-xl p-6 text-center">
            <h2 className="text-gray-600">{title}</h2>

            <p className="text-5xl font-bold text-blue-600 mt-4">
                {score}%
            </p>
        </div>
    );
}

export default ScoreCard;
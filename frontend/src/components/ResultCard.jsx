function ResultCard({ title, items, color }) {

    return (
        <div className="bg-white rounded-xl shadow p-5">

            <h2 className="font-bold text-xl mb-4">
                {title}
            </h2>

            <ul className="space-y-2">

                {items.map((item, index) => (

                    <li
                        key={index}
                        className={`px-3 py-2 rounded ${color}`}
                    >
                        {item}
                    </li>

                ))}

            </ul>

        </div>
    );
}

export default ResultCard;
function Kartu({ judul, children }) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-3">
                {judul}
            </h2>

            {children}
        </div>
    );
}
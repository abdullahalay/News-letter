

const Qzone = () => {
    return (
        <div className="bg-gray-100 p-4 rounded-md w-full mx-auto">
      <h2 className="text-lg font-semibold text-blue-800 mb-4 underline">Q-Zone</h2>

      {/* Card 1 */}
      <div className="mb-4">
        <div className="shadow-md rounded overflow-hidden">
          <img
            src="src/assets/qZone1.png"
            alt="Swimming"
            className="w-full h-40 object-cover"
          />
        </div>
        <p className="text-center font-medium mt-2">Swimming</p>
      </div>

      {/* Card 2 */}
      <div className="mb-4">
        <div className="shadow-md rounded overflow-hidden">
          <img
            src="src/assets/qZone2.png"
            alt="Classroom Fun"
            className="w-full h-40 object-cover"
          />
        </div>
        <p className="text-center font-medium mt-2">Classroom Fun</p>
      </div>

      {/* Card 3 */}
      <div className="mb-4">
        <div className="shadow-md rounded overflow-hidden">
          <img
            src="src/assets/qZone3.png"
            alt="Art & Craft"
            className="w-full h-40 object-cover"
          />
        </div>
        <p className="text-center font-medium mt-2">Art & Craft</p>
      </div>
    </div>
    );
};

export default Qzone;
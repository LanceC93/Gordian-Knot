import React, { useState } from "react";

export default function AddEventForm() {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    imageLink: "",
    startYear: "",
    startEra: "",
    endYear: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    //REMEMBER TO CHECK DATES ON SUBMISSION 1000 BC IS BEFORE 100 BC
    e.preventDefault();
    console.log(formData);
    // Add your submit logic here
  };

  return (
    <div className="flex max-w-5xl mx-auto mt-12 bg-white rounded-xl shadow-lg overflow-hidden">
    {/* Left Panel - Live Preview */}
    <div
    className="w-1/3 relative p-6 flex flex-col justify-center items-center text-center text-white bg-gray-800"
    style={{
        backgroundImage: formData.imageLink ? `url(${formData.imageLink})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
    }}
    >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2">
            {formData.name || "Add an Entry "}
            </h2>
            {(formData.startYear || formData.endYear) && (
            <p className="mb-2">
                {formData.startYear
                    ? `${formData.startYear} ${formData.startEra || ""}` : ""}
                {formData.endYear
                    ? ` - ${formData.endYear} ${formData.endEra || ""}` : ""}
            </p>
            )}
            <p className="text-sm">
            {formData.description || "Event description will appear here."}
            </p>
        </div>
    </div>
      {/* Right Section - Form */}
      <div className="w-2/3 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div className="flex flex-row justify-between">
            <div className="w-3/4">
                <label className="block text-gray-700 font-medium mb-1" htmlFor="name">
                    Name
                </label>
                <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
            </div>
            <div className="flex flex-col w-1/5">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                </label>
                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className= "h-full text-center rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                >
                    <option value="Event">Event</option>
                    <option value="Person">Person/s</option>
                    <option value="Thing">Thing</option>
                </select>
            </div>
          </div>
          {/* Optional Image Link */}
          <div>
            <label className="block text-gray-700 font-medium mb-1" htmlFor="imageLink">
              Image URL (Optional)
            </label>
            <input
              type="url"
              id="imageLink"
              name="imageLink"
              value={formData.imageLink}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Year Range */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-gray-700 font-medium mb-1" htmlFor="startYear">
                Start Year
              </label>
              <span className="flex justify-between">
                <input
                    type="number"
                    id="startYear"
                    name="startYear"
                    value={formData.startYear}
                    onChange={handleChange}
                    placeholder="e.g. 1850"
                    className="w-3/4 z-10 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <select
                    name="startEra"
                    value={formData.startEra}
                    onChange={handleChange}
                    className="w-1/5 text-center rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                    <option value="BC">BC</option>
                    <option value="AD">AD</option>
                </select>
            </span>
            </div>
            <div className="flex-1">
                <label className="block text-gray-700 font-medium mb-1" htmlFor="endYear">
                    End Year
                </label>
                <span className="flex justify-between">
                    <input
                        type="number"
                        id="endYear"
                        name="endYear"
                        value={formData.endYear}
                        onChange={handleChange}
                        placeholder="e.g. 1850"
                        className="w-3/4 z-10 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <select
                        name="endEra"
                        value={formData.endEra}
                        onChange={handleChange}
                        className="w-1/5 text-center rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        >
                        {formData.startEra === "AD" ? (
                            <option value="AD">AD</option>)
                        : (
                            <>
                                <option value="BC">BC</option>
                                <option value="AD">AD</option>
                                </>
                        )}
                    </select>
                </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 font-medium mb-1" htmlFor="description">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-md transition"
            >
              Add Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
